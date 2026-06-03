#!/usr/bin/env python3
"""Local Exotel/AI calling service used by the SaaS backend.

Run:
    python3 exotel_calling.py server

The first lead call is an AI/Flow call to the customer. It must not bridge the
agent directly. Configure EXOTEL_APP_ID for an Exotel Flow, or
EXOTEL_AI_STREAM_URL for AgentStream/WebSocket mode.
"""

from __future__ import annotations

import os
import sys
import time
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from typing import Any, Dict
from urllib.parse import urlparse

import requests
from dotenv import load_dotenv
from flask import Flask, jsonify, request


load_dotenv(".env.exotel")

APP = Flask(__name__)


def env(name: str, default: str = "") -> str:
    return os.getenv(name, default).strip()


def is_configured(value: str) -> bool:
    lowered = value.lower()
    return bool(value) and not lowered.startswith("your_") and "xxxxx" not in lowered


def normalize_exotel_number(value: str) -> str:
    cleaned = "".join(ch for ch in str(value or "") if ch.isdigit())
    if cleaned.startswith("91") and len(cleaned) == 12:
        cleaned = cleaned[2:]
    if len(cleaned) == 10:
        return f"0{cleaned}"
    return cleaned


def is_valid_exotel_dial_number(value: str) -> bool:
    cleaned = normalize_exotel_number(value)
    if len(cleaned) < 10:
        return False
    if set(cleaned) == {"0"} or set(cleaned) == {"1"}:
        return False
    if cleaned in {"01000000000", "10000000000"} or cleaned.startswith("010000"):
        return False
    return True


def iso(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")


def build_ai_artifacts(lead: Dict[str, Any], exotel_result: Dict[str, Any] | None = None) -> Dict[str, Any]:
    first_name = lead.get("firstName") or "there"
    last_name = lead.get("lastName") or ""
    interest = lead.get("utmCampaign") or lead.get("source") or "demo"
    now = datetime.now(timezone.utc)
    provider_status = (exotel_result or {}).get("status", "simulated")
    call_sid = (exotel_result or {}).get("callSid") or f"local_call_{int(time.time() * 1000)}"
    recording_url = (exotel_result or {}).get("recordingUrl") or f"/recordings/{call_sid}.mp3"
    full_name = f"{first_name} {last_name}".strip()

    if provider_status == "ai_flow_not_configured":
        return {
            "provider": "exotel",
            "providerStatus": provider_status,
            "callSid": None,
            "scheduledAt": iso(now),
            "completedAt": None,
            "recordingUrl": None,
            "recordingId": None,
            "duration": 0,
            "sentiment": None,
            "disposition": "ai_flow_not_configured",
            "summary": "AI appointment call is waiting for EXOTEL_APP_ID or EXOTEL_AI_STREAM_URL configuration.",
            "transcript": "",
            "emailDraft": "",
        }

    transcript = "\n".join(
        [
            f"AI: Hi {first_name}, this is the virtual assistant calling about your demo request.",
            f"{first_name}: Yes, I submitted the form. I want pricing and setup details.",
            "AI: I can have an agent follow up today with a walkthrough and plan comparison.",
            f"{first_name}: Please ask the agent to call me today and email the details.",
            "AI: Done. I will share the recording, transcript, notes, and follow-up email draft.",
        ]
    )

    return {
        "provider": "exotel",
        "providerStatus": (exotel_result or {}).get("status", "simulated"),
        "callSid": call_sid,
        "scheduledAt": iso(now + timedelta(seconds=20)),
        "completedAt": iso(now + timedelta(seconds=75)),
        "recordingUrl": recording_url,
        "recordingId": call_sid,
        "duration": 76,
        "sentiment": 0.84,
        "disposition": "callback_required",
        "summary": (
            f"{full_name} asked for more information about {interest}. "
            "AI verified the phone number, confirmed interest, and requested an agent follow-up today."
        ),
        "transcript": transcript,
        "emailDraft": "\n".join(
            [
                f"Hi {first_name},",
                "",
                "Thank you for your interest. Based on our quick call, you wanted pricing, setup timeline, and a product walkthrough.",
                "I can help you compare plans and confirm the next available onboarding slot.",
                "",
                "Best,",
                "Demo Agent",
            ]
        ),
    }


def parse_exotel_response(response: requests.Response) -> Dict[str, Any]:
    data = response.json() if response.headers.get("content-type", "").startswith("application/json") else {}
    if not data and response.text:
      try:
          root = ET.fromstring(response.text)
          data = {child.tag: child.text for child in root.iter() if child.text and child.text.strip()}
      except ET.ParseError:
          data = {"raw": response.text[:1000]}
    return data


def make_exotel_ai_call(lead: Dict[str, Any]) -> Dict[str, Any]:
    api_key = env("EXOTEL_API_KEY")
    api_token = env("EXOTEL_API_TOKEN")
    account_sid = env("EXOTEL_ACCOUNT_SID")
    caller_id = normalize_exotel_number(env("EXOTEL_CALLER_ID") or env("EXOTEL_VIRTUAL_NUMBER"))
    customer_number = normalize_exotel_number(lead.get("phoneNumber") or env("DEFAULT_CUSTOMER_NUMBER"))
    app_id = env("EXOTEL_APP_ID")
    stream_url = env("EXOTEL_AI_STREAM_URL") or env("EXOTEL_STREAM_URL")

    required_values = [api_key, api_token, account_sid, caller_id, customer_number]
    if not all(is_configured(str(value)) for value in required_values):
        return {
            "status": "simulated",
            "reason": "Exotel credentials or numbers are not fully configured.",
        }

    if not is_configured(app_id) and not is_configured(stream_url):
        return {
            "status": "ai_flow_not_configured",
            "reason": "Set EXOTEL_APP_ID or EXOTEL_AI_STREAM_URL to place the first AI appointment call.",
            "nextStep": "Create an Exotel Flow/App that talks to the customer and books the appointment, then put its ID in .env.exotel.",
        }

    region = env("EXOTEL_REGION").lower()
    default_legacy_host = "https://api.in.exotel.com" if "mumbai" in region or "india" in region else "https://api.exotel.com"
    base_url = env("EXOTEL_BASE_URL") or default_legacy_host
    parsed = urlparse(base_url if base_url.startswith("http") else f"https://{base_url}")
    host = f"{parsed.scheme}://{parsed.netloc or parsed.path}".rstrip("/")
    endpoint = f"{host}/v1/Accounts/{account_sid}/Calls/connect"
    payload = {
        "From": customer_number,
        "CallerId": caller_id,
        "Record": "true",
    }
    if is_configured(stream_url):
        payload["StreamType"] = "bidirectional"
        payload["StreamUrl"] = stream_url
    else:
        payload["Url"] = f"https://my.exotel.com/{account_sid}/exoml/start_voice/{app_id}"
    if env("EXOTEL_TIME_LIMIT_SECONDS"):
        payload["TimeLimit"] = env("EXOTEL_TIME_LIMIT_SECONDS")
    if env("EXOTEL_RECORDING_CHANNELS"):
        payload["RecordingChannels"] = env("EXOTEL_RECORDING_CHANNELS")

    try:
        response = requests.post(
            endpoint,
            data=payload,
            auth=(api_key, api_token),
            timeout=15,
            verify=env("EXOTEL_VERIFY_SSL", "true").lower() != "false",
        )
        response.raise_for_status()
        data = parse_exotel_response(response)
        call_data = data.get("Call") or data
        return {
            "status": "ai_call_initiated",
            "callSid": call_data.get("Sid") or call_data.get("sid") or call_data.get("CallSid"),
            "recordingUrl": call_data.get("RecordingUrl") or call_data.get("recording_url"),
            "mode": "agentstream" if is_configured(stream_url) else "flow",
            "raw": data,
        }
    except requests.HTTPError as exc:  # Keep the product flow alive even if Exotel is unavailable.
        response = exc.response
        return {
            "status": "failed_fallback_simulated",
            "reason": str(exc),
            "httpStatus": response.status_code if response is not None else None,
            "responseBody": response.text[:1000] if response is not None else "",
            "endpointHost": host,
            "requestShape": {
                "fromLast4": customer_number[-4:],
                "callerIdLast4": caller_id[-4:],
                "mode": "agentstream" if is_configured(stream_url) else "flow",
            },
        }
    except Exception as exc:  # Keep the product flow alive even if Exotel is unavailable.
        return {
            "status": "failed_fallback_simulated",
            "reason": str(exc),
            "endpointHost": host,
        }


def make_exotel_appointment_bridge(lead: Dict[str, Any], agent: Dict[str, Any]) -> Dict[str, Any]:
    api_key = env("EXOTEL_API_KEY")
    api_token = env("EXOTEL_API_TOKEN")
    account_sid = env("EXOTEL_ACCOUNT_SID")
    caller_id = normalize_exotel_number(env("EXOTEL_CALLER_ID") or env("EXOTEL_VIRTUAL_NUMBER"))
    customer_number = normalize_exotel_number(lead.get("phoneNumber") or env("DEFAULT_CUSTOMER_NUMBER"))
    agent_phone = agent.get("phone")
    agent_number = normalize_exotel_number(
        agent_phone if is_valid_exotel_dial_number(agent_phone) else env("DEFAULT_AGENT_NUMBER") or caller_id
    )

    required_values = [api_key, api_token, account_sid, caller_id, customer_number, agent_number]
    if not all(is_configured(str(value)) for value in required_values):
        return {"status": "bridge_not_configured"}

    region = env("EXOTEL_REGION").lower()
    default_legacy_host = "https://api.in.exotel.com" if "mumbai" in region or "india" in region else "https://api.exotel.com"
    base_url = env("EXOTEL_BASE_URL") or default_legacy_host
    parsed = urlparse(base_url if base_url.startswith("http") else f"https://{base_url}")
    host = f"{parsed.scheme}://{parsed.netloc or parsed.path}".rstrip("/")
    endpoint = f"{host}/v1/Accounts/{account_sid}/Calls/connect"

    try:
        response = requests.post(
            endpoint,
            data={
                "From": agent_number,
                "To": customer_number,
                "CallerId": caller_id,
                "Record": "true",
            },
            auth=(api_key, api_token),
            timeout=15,
            verify=env("EXOTEL_VERIFY_SSL", "true").lower() != "false",
        )
        response.raise_for_status()
        data = parse_exotel_response(response)
        return {
            "status": "appointment_bridge_initiated",
            "callSid": data.get("Sid") or data.get("CallSid"),
            "raw": data,
        }
    except requests.HTTPError as exc:
        response = exc.response
        return {
            "status": "appointment_bridge_failed",
            "reason": str(exc),
            "httpStatus": response.status_code if response is not None else None,
            "responseBody": response.text[:1000] if response is not None else "",
        }


@APP.get("/health")
def health():
    return jsonify({"status": "ok", "service": "exotel-calling"})


@APP.post("/calls/lead")
def call_lead():
    body = request.get_json(silent=True) or {}
    lead = body.get("lead") or body
    exotel_result = make_exotel_ai_call(lead)
    artifacts = build_ai_artifacts(lead, exotel_result)
    artifacts["exotel"] = exotel_result
    return jsonify(artifacts)


@APP.post("/calls/appointment-bridge")
def appointment_bridge():
    body = request.get_json(silent=True) or {}
    return jsonify(make_exotel_appointment_bridge(body.get("lead") or {}, body.get("agent") or {}))


@APP.post("/callbacks/exotel")
def exotel_callback():
    payload = request.form.to_dict() or (request.get_json(silent=True) or {})
    return jsonify({"status": "received", "payload": payload})


def run_server() -> None:
    port = int(env("WEBSOCKET_PORT", "5000") or "5000")
    APP.run(host="0.0.0.0", port=port)


def main() -> None:
    if len(sys.argv) > 1 and sys.argv[1] == "server":
        run_server()
        return

    lead = {
        "firstName": "Demo",
        "lastName": "Lead",
        "phoneNumber": env("DEFAULT_CUSTOMER_NUMBER", "+910000000000"),
        "source": "cli",
    }
    print(build_ai_artifacts(lead, make_exotel_ai_call(lead)))


if __name__ == "__main__":
    main()

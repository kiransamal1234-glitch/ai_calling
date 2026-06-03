# Database Migrations

This directory contains database migration files for the Call Center SaaS platform.

## Setup

### Generate Migration

```bash
cd backend

# Generate a new migration
npm run migration:generate -- -n <MigrationName>
```

### Run Migrations

```bash
# Run pending migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

## Migration Files

Migrations are automatically generated based on entity changes when using `typeorm migration:generate`.

## Best Practices

1. **Version Control**: Always commit migrations
2. **Testing**: Test migrations on staging before production
3. **Naming**: Use descriptive names (e.g., `AddAgentStatsColumns`)
4. **Rollback**: Always write both up and down migrations
5. **Data**: Be careful with data migrations

## Common Migrations

Example migrations for common scenarios:

### Add New Column
```typescript
import { MigrationInterface, QueryRunner, TableColumn } from "typeorm";

export class AddNewColumn1234567890123 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.addColumn("users", 
            new TableColumn({
                name: "newColumn",
                type: "varchar",
                isNullable: true,
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropColumn("users", "newColumn");
    }
}
```

### Create New Table
```typescript
import { MigrationInterface, QueryRunner, Table } from "typeorm";

export class CreateNewTable1234567890123 implements MigrationInterface {
    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.createTable(
            new Table({
                name: "new_table",
                columns: [
                    {
                        name: "id",
                        type: "uuid",
                        isPrimary: true,
                    },
                    // ... more columns
                ],
            })
        );
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.dropTable("new_table");
    }
}
```

## Troubleshooting

### Migration Failed
- Check if database exists
- Verify database credentials
- Check for syntax errors
- Look at migration logs

### Rollback Issues
- Ensure down() method is properly implemented
- Check for foreign key constraints
- Manual rollback may be needed

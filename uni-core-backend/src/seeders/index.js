import dns from 'dns';
import env from '../config/env.js';
import { connectDB, disconnectDB } from '../config/db.js';
import Permission from '../models/permission.model.js';
import Role from '../models/role.model.js';
import { seedPermissions } from './permission.seeder.js';
import { seedRoles } from './role.seeder.js';

if (env.MONGODB_URI.startsWith('mongodb+srv://')) {
  dns.setServers(['1.1.1.1', '8.8.8.8']);
}

export async function runAccessControlSeeders() {
  await Permission.createIndexes();
  await Role.createIndexes();

  const permissionResult = await seedPermissions();
  console.log(
    `Permissions seeded (${permissionResult.totalDefined} defined): ` +
      `${permissionResult.created} created, ${permissionResult.updated} updated, ${permissionResult.unchanged} unchanged`
  );

  const roleResult = await seedRoles();
  console.log(
    `Roles seeded (${roleResult.totalDefined} defined): ` +
      `${roleResult.created} created, ${roleResult.updated} updated, ${roleResult.unchanged} unchanged`
  );

  return { permissionResult, roleResult };
}

async function main() {
  let exitCode = 0;

  try {
    await connectDB();
    await runAccessControlSeeders();
    console.log('Access control seeding completed successfully.');
  } catch (error) {
    console.error('Access control seeding failed:', error);
    exitCode = 1;
  } finally {
    await disconnectDB();
  }

  process.exit(exitCode);
}

main();

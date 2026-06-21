import { PrismaClient, Role } from '../../prisma/generated';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const email = 'admiin@acadifysolution.com';
    const password = 'Acadify@2026!';
    const name = 'Verify Super Admin';

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            password: hashedPassword,
            role: Role.SUPER_ADMIN,
        },
        create: {
            email,
            password: hashedPassword,
            name,
            role: Role.SUPER_ADMIN,
        },
    });

    console.log('Super Admin User Created/Updated:', user.email);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

import { FastifyPluginAsync } from 'fastify';
import { hash } from 'argon2';
import { AppDataSourse } from '../../db/data-source';
import { User } from '../../db/entities/user.entity';
import { registerSchema } from './auth.schemas';

// register plugin
// everyone routes
export const authRoutes: FastifyPluginAsync = async (app) => {
    const userRepository = AppDataSourse.getRepository(User); // input to db

    // post -> register
    app.post('/register', async (request, reply) => {
        const parseBody = registerSchema.safeParse(request.body);

        if (!parseBody.success) {
            return reply.code(400).send({
                message: 'Validation error',
                errors: parseBody.error.issues.map((issue) => ({
                    path: issue.path.join('.'),
                    message: issue.message,
                })),
            });
        }

        const { email, password, name } = parseBody.data;
        const existingUser = await userRepository.findOne({ where: { email } });

        if (existingUser) {
            return reply
                .code(409)
                .send({ message: 'Пользователь с таким email уже есть' });
        }

        const passwordHash = await hash(password);
        const user = userRepository.create({
            email,
            passwordHash,
            name,
        });

        const savedUser = await userRepository.save(user);
        const token = await reply.jwtSign({
            sub: savedUser.id,
            email: savedUser.email,
        });

        return reply.code(201).send({
            token,
            user: {
                id: savedUser.id,
                email: savedUser.email,
                name: savedUser.name,
            },
        });
    });
};

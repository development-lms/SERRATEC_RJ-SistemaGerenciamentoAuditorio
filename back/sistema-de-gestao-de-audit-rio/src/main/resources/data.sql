CREATE SCHEMA IF NOT EXISTS gestao_auditorio;


INSERT INTO users (user_id, username, email, password, cpf, role)
VALUES ('550e8400-e29b-41d4-a716-446655440000', 'username', 'username@email.com', '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy', '12345678909', 'ADMIN');

INSERT INTO users (user_id, username, email, password, cpf, role)
VALUES ('fa89de52-3410-4378-933a-b0c42349c07f', 'username2', 'username2@email.com','$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy', '09876543212', 'MANAGER');

INSERT INTO users (user_id, username, email, password, cpf, role)
VALUES
    (
        'd7422380-82db-4255-95da-a08badfb5291',
        'collaborator',
        'collaborator@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '23454365478',
        'COLLABORATOR'
    );

-- Segundo usuário (MANAGER)
INSERT INTO users (user_id, username, email, password, cpf, role)
VALUES
    (
        '6d865d20-c8af-4195-91b9-43d4443e60b6',
        'collaborator',
        'collaborator2@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '78909876545',
        'COLLABORATOR'
    );
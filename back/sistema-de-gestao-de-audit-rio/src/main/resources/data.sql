CREATE SCHEMA IF NOT EXISTS gestao_auditorio;


INSERT INTO companies (company_id, cnpj, email, name)
VALUES
    (
        '58a5bfab-eacd-49e9-b1b3-58f43b954056',
        '12345654789098',
        'company@email.com',
        'company'
    );

INSERT INTO companies (company_id, cnpj, email, name)
VALUES
    (
        'db72b375-bd1b-4257-91ca-040fdd807f55',
        '12349854789098',
        'company2@email.com',
        'company2'
    );

INSERT INTO company_hours_quota (company_hours_quota_id, monthly_limit_hours, consumed_hours, additional_hours_approved, company_id)
VALUES
    (
             'e3b45cf0-9a31-49d6-8b6a-98cf8c6b6a77',
             20,
             5,
             2,
             'db72b375-bd1b-4257-91ca-040fdd807f55'
    );



INSERT INTO accessibility (accessibility_id, access_ramp, elevator, accessible_bathroom, accessible_parking,
                           directional_tactile_flooring, braille_signage, audio_guidance_system)
VALUES
    (
        'edb026ef-09c2-4d0a-9cf2-9318bb84ca50',
        true,
        true,
     true,
     true,
     true,
     true,
     true
    );

INSERT INTO venues (venue_id, capacity, image, name, parking, divisible, size, venue_type, accessibility_id,  maximum_months,
                    opening_time,
                    closing_time)
VALUES
    (
        '92cd69dc-9f14-4790-a45d-5c67a8339918',
        '10',
        'image',
        'Auditório 1',
        true,
     false,
        '10',
        'MEETING_ROOM',
     'edb026ef-09c2-4d0a-9cf2-9318bb84ca50',
        6,
        '08:00:00',
        '18:00:00'
    );


INSERT INTO users (user_id, username, email, password, cpf, role, company_id, photo_url, phone_number, rg_number)
VALUES ('550e8400-e29b-41d4-a716-446655440000',
        'username',
        'username@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '12345678909', 'ADMIN',
        'db72b375-bd1b-4257-91ca-040fdd807f55',
        'https://picsum.photos/200/300',
        '21988881111',
        '  '
       );

INSERT INTO users (user_id, username, email, password, cpf, role, company_id, photo_url, phone_number, rg_number)
VALUES (
        'fa89de52-3410-4378-933a-b0c42349c07f',
        'username2',
        'username2@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '09876543212',
        'MANAGER',
        'db72b375-bd1b-4257-91ca-040fdd807f55',
        'https://picsum.photos/200/400',
        '21999991111',
        '556677889'
       );

INSERT INTO users (user_id, username, email, password, cpf, role, company_id, photo_url, phone_number, rg_number)
VALUES
    (
        'd7422380-82db-4255-95da-a08badfb5291',
        'collaborator',
        'collaborator@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '23454365478',
        'MANAGER',
     '58a5bfab-eacd-49e9-b1b3-58f43b954056',
     'https://picsum.photos/200/500',
     '21988882222',
     '112223335'
    );

-- Segundo usuário (MANAGER)
INSERT INTO users (user_id, username, email, password, cpf, role, company_id, photo_url, phone_number, rg_number)
VALUES
    (
        '6d865d20-c8af-4195-91b9-43d4443e60b6',
        'collaborator2',
        'collaborator2@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '78909876545',
        'COLLABORATOR',
     'db72b375-bd1b-4257-91ca-040fdd807f55',
     'https://picsum.photos/200/600',
     '21988883333',
     '556677880'
    );



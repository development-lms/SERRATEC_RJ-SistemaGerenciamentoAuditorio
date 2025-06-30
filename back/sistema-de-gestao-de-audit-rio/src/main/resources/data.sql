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

INSERT INTO company_hours_quota (company_hours_quota_id, monthly_limit_hours, consumed_hours, additional_hours_approved, company_id,
                                 max_monthly_hours_auditorium, max_monthly_hours_coworking, max_monthly_hours_meeting_room)
VALUES
    (
             'e3b45cf0-9a31-49d6-8b6a-98cf8c6b6a77',
             20,
             5,
             2,
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             12,
             12,
             12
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

INSERT INTO venues (venue_id, name, capacity, size, image, minimum_hours_to_cancel, parking, accessibility_id, venue_type,
                   divisible, maximum_months, opening_time, closing_time, cancellation_deadline_hours)
VALUES
    (
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'Complexo de Salas',
             500,
             300.0,
             'https://example.com/complexo.jpg',
             96,
             true,
             'edb026ef-09c2-4d0a-9cf2-9318bb84ca50',
             'AUDITORIUM',
             true,
             6,
             '07:00:00',
             '23:00:00',
             96
         );

INSERT INTO sub_venues (sub_venue_id, venue_id, name, capacity, maximum_months, opening_time, closing_time
) VALUES (
             'ee5d931a-83e1-49be-946a-1c3b3c920c79',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'Sala A',
             100,
             6,
             '07:00:00',
             '23:00:00'
         );

INSERT INTO sub_venues (sub_venue_id, venue_id, name, capacity, maximum_months, opening_time, closing_time
) VALUES (
             'faf2bab0-f8b6-4e80-955d-20e5d2c9d209',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'Sala B',
             150,
             6,
             '07:00:00',
             '23:00:00'
         );

INSERT INTO venues (venue_id, name, capacity, size, image, parking, accessibility_id, venue_type, divisible, maximum_months,
                    opening_time, closing_time, minimum_hours_to_cancel, cancellation_deadline_hours
) VALUES (
             'f5867870-52c3-4e78-885a-6618540a28a9',
             'Auditório Principal',
             150,
             '10x10',
             'string',
             true,
             'edb026ef-09c2-4d0a-9cf2-9318bb84ca50',
             'MEETING_ROOM',
             false,
             6,
             '08:00:00',
             '22:00:00',
             96,
             96
         );

INSERT INTO users (user_id, username, email, password, cpf, role, company_id, photo_url, phone_number, rg_number)
VALUES ('550e8400-e29b-41d4-a716-446655440000',
        'username',
        'username@email.com',
        '$2a$10$GiseHkdvwOFr7A9KRWbeiOmg/PYPhWVjdm42puLfOzR/gIAQrsAGy',
        '12345678909',
        'ADMIN',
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


INSERT INTO scheduling_register_request (scheduling_id, name, description, start_at, end_at, created_at, created_by,
                                         id_company, id_venue, status
) VALUES (
             '34b0f985-14f2-4f23-af16-82f25db9f505',
             'reunião',
             'reunião',
             '2025-07-30T16:00:23.344',
             '2025-07-30T17:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             'f5867870-52c3-4e78-885a-6618540a28a9',
             'APPROVED'
         );

INSERT INTO scheduling (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                        id_venue, register_request_id
) VALUES (
             '58e64c82-d6eb-47af-8cf6-1ee4f96a8374',
             'reunião',
             'reunião',
             '2025-07-30T16:00:23.344',
             '2025-07-30T17:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             'f5867870-52c3-4e78-885a-6618540a28a9',
             '34b0f985-14f2-4f23-af16-82f25db9f505'
         );


INSERT INTO scheduling_register_request (scheduling_id, name, description, start_at, end_at, created_at, created_by,
                                         id_company, id_venue, status
) VALUES (
             '116ebccb-229c-4b0a-ac0e-1300caa9b5f2',
             'reunião',
             'reunião',
             '2025-07-30T09:00:23.344',
             '2025-07-30T10:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             'f5867870-52c3-4e78-885a-6618540a28a9',
             'APPROVED'
         );

INSERT INTO scheduling (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                        id_venue, register_request_id
) VALUES (
             '7e060e4d-1f25-4e23-bd65-b7f8dad99b98',
             'reunião',
             'reunião',
             '2025-07-30T09:00:23.344',
             '2025-07-30T10:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             'f5867870-52c3-4e78-885a-6618540a28a9',
             '116ebccb-229c-4b0a-ac0e-1300caa9b5f2'
         );


INSERT INTO scheduling_register_request (
    scheduling_id, name, description ,start_at , end_at, created_at, created_by, id_company, id_venue, booking_period,
                                         status
) VALUES (
             '61c9306b-e8de-45e4-b7ac-30fa87467948',
             'reunião',
             'reunião',
             '2025-07-22T08:00:23.344',
             '2025-07-22T12:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'MORNING',
             'APPROVED'
         );

INSERT INTO scheduling (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                        id_venue, register_request_id, booking_period
) VALUES (
             '784f0fa2-2205-4b22-96cc-077ef32e543c',
             'reunião',
             'reunião',
             '2025-07-22T08:00:23.344',
             '2025-07-22T12:01:23.344',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             '61c9306b-e8de-45e4-b7ac-30fa87467948',
             'MORNING'
         );

INSERT INTO scheduling_register_request (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                                         id_venue, sub_venue_id, booking_period, status
) VALUES (
             '82a4f3ef-5184-4fb8-a7ea-4ca77b92fbb1',
             'reunião',
             'reunião',
             '2025-07-30T08:00:37.254',
             '2025-07-30T12:00:37.254',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'ee5d931a-83e1-49be-946a-1c3b3c920c79',
             'MORNING',
             'APPROVED'
         );

INSERT INTO scheduling (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                        id_venue, sub_auditorium_id, register_request_id, booking_period
) VALUES (
             'ac820b81-4798-4d76-8c4a-c4eee01d1084',
             'reunião',
             'reunião',
             '2025-06-30T08:00:37.254',
             '2025-06-30T12:00:37.254',
             NOW(),
             'fa89de52-3410-4378-933a-b0c42349c07f',
             'db72b375-bd1b-4257-91ca-040fdd807f55',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'ee5d931a-83e1-49be-946a-1c3b3c920c79',
             '82a4f3ef-5184-4fb8-a7ea-4ca77b92fbb1',
             'MORNING'
         );

INSERT INTO scheduling_register_request (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                                         id_venue, sub_venue_id, booking_period, status
) VALUES (
             '420e936b-f84b-4c1b-a253-c9ac0e99eccc',
             'reunião',
             'reunião',
             '2025-07-30T08:00:37.254',
             '2025-07-30T12:00:37.254',
             NOW(),
             'd7422380-82db-4255-95da-a08badfb5291',
             '58a5bfab-eacd-49e9-b1b3-58f43b954056',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'ee5d931a-83e1-49be-946a-1c3b3c920c79',
             'MORNING',
             'APPROVED'
         );

INSERT INTO scheduling (scheduling_id, name, description, start_at, end_at, created_at, created_by, id_company,
                        id_venue, sub_auditorium_id, register_request_id, booking_period
) VALUES (
             '0ca82534-c917-4cf6-b806-cfe80cec2d05',
             'reunião',
             'reunião',
             '2025-06-30T08:00:37.254',
             '2025-06-30T12:00:37.254',
             NOW(),
             'd7422380-82db-4255-95da-a08badfb5291',
             '58a5bfab-eacd-49e9-b1b3-58f43b954056',
             '90f84536-4eee-4a69-a37f-b31d425741fa',
             'ee5d931a-83e1-49be-946a-1c3b3c920c79',
             '420e936b-f84b-4c1b-a253-c9ac0e99eccc',
             'MORNING'
         );





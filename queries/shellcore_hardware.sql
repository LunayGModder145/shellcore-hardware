--
-- PostgreSQL database dump
--

\restrict QAlUa58VkwGiGl77K4sKyES2N1IdCqHdabF8myhNhzcF42iVFhXIaotbDY5kO5R

-- Dumped from database version 18.6 (Debian 18.6-1.pgdg13+2)
-- Dumped by pg_dump version 18.6 (Debian 18.6-1.pgdg13+2)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS "products_manufacturerId_fkey";
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS "orders_userId_fkey";
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_pkey;
ALTER TABLE IF EXISTS ONLY public.users DROP CONSTRAINT IF EXISTS users_email_key;
ALTER TABLE IF EXISTS ONLY public.products DROP CONSTRAINT IF EXISTS products_pkey;
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS orders_pkey;
ALTER TABLE IF EXISTS ONLY public.orders DROP CONSTRAINT IF EXISTS "orders_orderNumber_key";
ALTER TABLE IF EXISTS ONLY public.manufacturers DROP CONSTRAINT IF EXISTS manufacturers_pkey;
ALTER TABLE IF EXISTS ONLY public.manufacturers DROP CONSTRAINT IF EXISTS manufacturers_name_key;
ALTER TABLE IF EXISTS ONLY public.manufacturers DROP CONSTRAINT IF EXISTS manufacturers_cif_key;
ALTER TABLE IF EXISTS public.users ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.products ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.orders ALTER COLUMN id DROP DEFAULT;
ALTER TABLE IF EXISTS public.manufacturers ALTER COLUMN id DROP DEFAULT;
DROP SEQUENCE IF EXISTS public.users_id_seq;
DROP TABLE IF EXISTS public.users;
DROP SEQUENCE IF EXISTS public.products_id_seq;
DROP TABLE IF EXISTS public.products;
DROP SEQUENCE IF EXISTS public.orders_id_seq;
DROP TABLE IF EXISTS public.orders;
DROP SEQUENCE IF EXISTS public.manufacturers_id_seq;
DROP TABLE IF EXISTS public.manufacturers;
SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: manufacturers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.manufacturers (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    cif character varying(255) NOT NULL,
    address character varying(255) NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.manufacturers OWNER TO postgres;

--
-- Name: manufacturers_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.manufacturers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.manufacturers_id_seq OWNER TO postgres;

--
-- Name: manufacturers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.manufacturers_id_seq OWNED BY public.manufacturers.id;


--
-- Name: orders; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.orders (
    id integer NOT NULL,
    "orderNumber" character varying(255) NOT NULL,
    "userId" integer NOT NULL,
    items jsonb NOT NULL,
    "totalAmount" numeric(10,2) NOT NULL,
    "estimatedDeliveryMinutes" integer NOT NULL,
    status character varying(255) DEFAULT 'CONFIRMED_SIMULATED'::character varying NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.orders OWNER TO postgres;

--
-- Name: orders_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.orders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.orders_id_seq OWNER TO postgres;

--
-- Name: orders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.orders_id_seq OWNED BY public.orders.id;


--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    relevance integer DEFAULT 0 NOT NULL,
    price numeric(10,2) NOT NULL,
    category character varying(255) NOT NULL,
    description text NOT NULL,
    specs jsonb,
    "imageUrl" character varying(255),
    "manufacturerId" integer NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.products_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.products_id_seq OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.products_id_seq OWNED BY public.products.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.users (
    id integer NOT NULL,
    "fullName" character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    "shippingAddress" character varying(255) NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


ALTER TABLE public.users OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.users_id_seq OWNER TO postgres;

--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: manufacturers id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.manufacturers ALTER COLUMN id SET DEFAULT nextval('public.manufacturers_id_seq'::regclass);


--
-- Name: orders id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders ALTER COLUMN id SET DEFAULT nextval('public.orders_id_seq'::regclass);


--
-- Name: products id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products ALTER COLUMN id SET DEFAULT nextval('public.products_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: manufacturers; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") VALUES (1, 'NVIDIA', 'A28459102', 'Calle de Rosario Pino 14, 28020 Madrid, España', '2026-12-08 18:08:26.9+00', '2026-12-08 18:08:26.9+00');
INSERT INTO public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") VALUES (2, 'Lenovo', 'B83910452', 'Calle de la Princesa 5, 28008 Madrid, España', '2026-12-08 18:08:26.9+00', '2026-12-08 18:08:26.9+00');
INSERT INTO public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") VALUES (3, 'Rode Microphones', 'W0429183A', '107 Carnarvon St, Silverwater NSW 2128, Australia', '2026-12-08 18:08:26.9+00', '2026-12-08 18:08:26.9+00');
INSERT INTO public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") VALUES (4, 'Focusrite Audio', 'W8291047B', 'Bourne End Business Park, Bucks SL8 5AQ, Reino Unido', '2026-12-08 18:08:26.9+00', '2026-12-08 18:08:26.9+00');
INSERT INTO public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") VALUES (5, 'ASUS ROG', 'B87123094', 'Calle de Orense 34, 28020 Madrid, España', '2026-12-08 18:08:26.9+00', '2026-12-08 18:08:26.9+00');


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.orders (id, "orderNumber", "userId", items, "totalAmount", "estimatedDeliveryMinutes", status, "createdAt", "updatedAt") VALUES (1, 'SHC-2026-0001', 1, '[{"name": "Rode NT1 Signature Series Condenser Mic", "quantity": 1, "productId": 10, "unitPrice": 169}, {"name": "Focusrite Scarlett Solo 4th Gen", "quantity": 1, "productId": 16, "unitPrice": 139}]', 308.00, 28, 'CONFIRMED_SIMULATED', '2026-12-08 18:08:26.928+00', '2026-12-08 18:08:26.928+00');
INSERT INTO public.orders (id, "orderNumber", "userId", items, "totalAmount", "estimatedDeliveryMinutes", status, "createdAt", "updatedAt") VALUES (2, 'SHC-2026-0002', 2, '[{"name": "Lenovo LOQ 15 RTX 4060 16GB RAM", "quantity": 1, "productId": 9, "unitPrice": 999}]', 999.00, 35, 'CONFIRMED_SIMULATED', '2026-12-08 18:08:26.928+00', '2026-12-08 18:08:26.928+00');
INSERT INTO public.orders (id, "orderNumber", "userId", items, "totalAmount", "estimatedDeliveryMinutes", status, "createdAt", "updatedAt") VALUES (3, 'SHC-2026-0003', 3, '[{"name": "ASUS ROG Azoth Wireless Mechanical Keyboard", "quantity": 1, "productId": 22, "unitPrice": 249}]', 249.00, 19, 'CONFIRMED_SIMULATED', '2026-12-08 18:08:26.928+00', '2026-12-08 18:08:26.928+00');


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (1, 'NVIDIA GeForce RTX 5090 Founders Edition 32GB', 99, 2349.00, 'GPU', 'Tarjeta gráfica de referencia para renderizado 3D, entrenamiento local de modelos y gaming 4K.', '{"Bus": "512-bit", "TDP": "575W", "VRAM": "32 GB GDDR7"}', '/images/products/rtx-5090.jpg', 1, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (2, 'NVIDIA RTX 6000 Ada Generation Workstation 48GB', 95, 6890.00, 'GPU', 'Aceleradora profesional para estaciones de trabajo, simulación y cargas de IA intensivas.', '{"TDP": "300W", "VRAM": "48 GB GDDR6 ECC", "CUDA Cores": 18176}', '/images/products/rtx-6000-ada.jpg', 1, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (3, 'NVIDIA GeForce RTX 4080 Super 16GB', 91, 1099.00, 'GPU', 'Alto rendimiento en 1440p/4K y aceleración por hardware para edición y flujos creativos.', '{"Bus": "256-bit", "TDP": "320W", "VRAM": "16 GB GDDR6X"}', '/images/products/rtx-4080-super.jpg', 1, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (4, 'NVIDIA GeForce RTX 4070 Ti Super 16GB', 84, 849.00, 'GPU', 'Equilibrio sólido entre memoria de vídeo, eficiencia térmica y rendimiento en creadores.', '{"Bus": "256-bit", "TDP": "285W", "VRAM": "16 GB GDDR6X"}', '/images/products/rtx-4070-ti-super.jpg', 1, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (5, 'NVIDIA GeForce RTX 4060 8GB Dual', 72, 319.00, 'GPU', 'Opción compacta y de bajo consumo para equipos de entrada y 1080p con DLSS.', '{"Bus": "128-bit", "TDP": "115W", "VRAM": "8 GB GDDR6"}', '/images/products/rtx-4060.jpg', 1, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (6, 'Lenovo ThinkStation P3 Ultra Workstation', 93, 2790.00, 'Workstation', 'Estación de trabajo compacta de alto rendimiento para ingeniería, datos y desarrollo.', '{"RAM": "64 GB DDR5", "Storage": "2 TB NVMe SSD", "Form Factor": "SFF Workstation"}', '/images/products/thinkstation-p3-ultra.jpg', 2, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (7, 'Lenovo Legion Pro 7i RTX 4090 32GB RAM', 96, 3199.00, 'Laptop', 'Portátil de gran potencia con pantalla de alta tasa de refresco y refrigeración avanzada.', '{"RAM": "32 GB DDR5", "Display": "16\" 240Hz QHD+", "Storage": "2 TB SSD"}', '/images/products/legion-pro-7i.jpg', 2, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (8, 'Lenovo ThinkPad P16 Gen 2 Mobile Workstation', 88, 2540.00, 'Laptop', 'Portátil profesional pensado para compilación, virtualización y trabajo continuo.', '{"RAM": "64 GB DDR5", "Display": "16\" IPS", "Storage": "1 TB SSD"}', '/images/products/thinkpad-p16.jpg', 2, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (9, 'Lenovo LOQ 15 RTX 4060 16GB RAM', 76, 999.00, 'Laptop', 'Portátil versátil para estudio, programación y sesiones de juego sin disparar el presupuesto.', '{"RAM": "16 GB DDR5", "Display": "15.6\" 144Hz FHD", "Storage": "1 TB SSD"}', '/images/products/lenovo-loq-15.jpg', 2, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (10, 'Rode NT1 Signature Series Condenser Mic', 97, 169.00, 'Audio', 'Micrófono de condensador de diafragma grande con ruido propio ultra bajo para voces.', '{"Capsule": "1\" Large Diaphragm", "Connection": "XLR", "Polar Pattern": "Cardioid"}', '/images/products/rode-nt1.jpg', 3, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (11, 'Rode PodMic USB Broadcast Dynamic Mic', 85, 199.00, 'Audio', 'Micrófono dinámico con doble conectividad XLR y USB-C para voz, streaming y podcast.', '{"DSP": "Built-in APHEX", "Connection": "XLR / USB-C", "Polar Pattern": "Cardioid"}', '/images/products/rode-podmic-usb.jpg', 3, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (12, 'Rode NT5 Matched Pair Small Diaphragm', 79, 389.00, 'Audio', 'Pareja emparejada de condensador de diafragma pequeño para acústica y captura estéreo.', '{"Capsule": "0.5\" Condenser", "Connection": "XLR", "Polar Pattern": "Cardioid"}', '/images/products/rode-nt5-pair.jpg', 3, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (13, 'Rode PSA1+ Studio Boom Arm', 82, 129.00, 'Audio', 'Brazo articulado silencioso con gestión de cableado integrado para estudio y escritorio.', '{"Reach": "940 mm", "Max Load": "1.2 kg", "Threading": "3/8\" y 5/8\""}', '/images/products/rode-psa1-plus.jpg', 3, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (14, 'Rodecaster Duo Integrated Audio Production', 90, 529.00, 'Audio', 'Consola compacta de producción de audio con previos Revolution y pads programables.', '{"USB": "Dual USB-C", "Preamps": "2x Revolution", "Resolution": "24-bit / 96kHz"}', '/images/products/rodecaster-duo.jpg', 3, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (15, 'Focusrite Scarlett 2i2 4th Gen USB Interface', 98, 199.00, 'Audio', 'Interfaz de audio de dos entradas con previos detallados, Air Mode y Auto Gain.', '{"Inputs": "2x Mic/Line/Inst", "Resolution": "24-bit / 192kHz", "Phantom Power": "+48V"}', '/images/products/scarlett-2i2-4th.jpg', 4, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (16, 'Focusrite Scarlett Solo 4th Gen', 89, 139.00, 'Audio', 'Interfaz compacta de un canal para grabación vocal, guitarra y producción en casa.', '{"Inputs": "1x Mic + 1x Inst", "Resolution": "24-bit / 192kHz", "Phantom Power": "+48V"}', '/images/products/scarlett-solo-4th.jpg', 4, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (17, 'Focusrite Scarlett 4i4 4th Gen', 86, 279.00, 'Audio', 'Interfaz de cuatro entradas y cuatro salidas con loopback y routing flexible.', '{"MIDI": "Yes (DIN)", "Inputs": "4x Analog Inputs", "Resolution": "24-bit / 192kHz"}', '/images/products/scarlett-4i4-4th.jpg', 4, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (18, 'Focusrite Clarett+ 2Pre USB-C Interface', 87, 499.00, 'Audio', 'Interfaz de gama superior con previos de baja distorsión y emulación analógica ISA.', '{"ADAT": "Optical Input", "Inputs": "2x Mic/Line/Inst", "Resolution": "24-bit / 192kHz"}', '/images/products/clarett-2pre.jpg', 4, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (19, 'ASUS ROG Strix GeForce RTX 4090 OC 24GB', 94, 2199.00, 'GPU', 'Ensamblaje de alta gama con disipación de gran tamaño y doble BIOS.', '{"TDP": "450W", "VRAM": "24 GB GDDR6X", "Cooling": "Triple Axial-tech"}', '/images/products/rog-strix-4090.jpg', 5, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (20, 'ASUS ROG Swift OLED PG27AQDM 27" 240Hz', 92, 949.00, 'Monitor', 'Monitor OLED QHD a 240 Hz con respuesta instantánea y alto contraste.', '{"Panel": "27\" OLED QHD", "Refresh Rate": "240Hz", "Response Time": "0.03ms"}', '/images/products/rog-swift-oled.jpg', 5, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (21, 'ASUS ROG Strix X670E-E Gaming WiFi', 81, 479.00, 'Motherboard', 'Placa base ATX con soporte DDR5, PCIe 5.0 y amplia conectividad de almacenamiento.', '{"Memory": "DDR5", "Socket": "AM5", "Expansion": "PCIe 5.0 x16"}', '/images/products/rog-x670e-e.jpg', 5, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');
INSERT INTO public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") VALUES (22, 'ASUS ROG Azoth Wireless Mechanical Keyboard', 78, 249.00, 'Peripherals', 'Teclado mecánico custom 75% con pantalla OLED, junta de silicona y conectividad tri-mode.', '{"Layout": "75%", "Hot-Swap": true, "Connectivity": "2.4GHz / BT / USB"}', '/images/products/rog-azoth.jpg', 5, '2026-12-08 18:08:26.915+00', '2026-12-08 18:08:26.915+00');


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO public.users (id, "fullName", email, "shippingAddress", "createdAt", "updatedAt") VALUES (1, 'Javier Morales', 'javier.morales@example.com', 'Calle de Alcalá 142, 28009 Madrid', '2026-12-08 18:08:26.925+00', '2026-12-08 18:08:26.925+00');
INSERT INTO public.users (id, "fullName", email, "shippingAddress", "createdAt", "updatedAt") VALUES (2, 'Lucía Herrera', 'lucia.herrera@example.com', 'Paseo de la Castellana 88, 28046 Madrid', '2026-12-08 18:08:26.925+00', '2026-12-08 18:08:26.925+00');
INSERT INTO public.users (id, "fullName", email, "shippingAddress", "createdAt", "updatedAt") VALUES (3, 'Diego Navarro', 'diego.navarro@example.com', 'Calle de Serrano 54, 28001 Madrid', '2026-12-08 18:08:26.925+00', '2026-12-08 18:08:26.925+00');


--
-- Name: manufacturers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.manufacturers_id_seq', 5, true);


--
-- Name: orders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.orders_id_seq', 3, true);


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.products_id_seq', 22, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: manufacturers manufacturers_cif_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_cif_key UNIQUE (cif);


--
-- Name: manufacturers manufacturers_name_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_name_key UNIQUE (name);


--
-- Name: manufacturers manufacturers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_pkey PRIMARY KEY (id);


--
-- Name: orders orders_orderNumber_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "orders_orderNumber_key" UNIQUE ("orderNumber");


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: orders orders_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "orders_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: products products_manufacturerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "products_manufacturerId_fkey" FOREIGN KEY ("manufacturerId") REFERENCES public.manufacturers(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict QAlUa58VkwGiGl77K4sKyES2N1IdCqHdabF8myhNhzcF42iVFhXIaotbDY5kO5R


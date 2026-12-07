--
-- PostgreSQL database dump
--

\restrict kZNInkLrgxTbaBQXLnMHS9pmShAiL6Qr4IZDmd1DwFNg42MkmZ1lBtAP1U7Phvo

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

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: manufacturers; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.manufacturers (
    id integer NOT NULL,
    name character varying(255) NOT NULL,
    cif character varying(255) NOT NULL,
    address character varying(255) NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


--
-- Name: manufacturers_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.manufacturers_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: manufacturers_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.manufacturers_id_seq OWNED BY public.manufacturers.id;


--
-- Name: orders; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.orders (
    id integer NOT NULL,
    "orderNumber" character varying(255) NOT NULL,
    items jsonb DEFAULT '[]'::jsonb NOT NULL,
    "totalAmount" numeric(10,2) NOT NULL,
    "estimatedDeliveryMinutes" integer NOT NULL,
    status character varying(255) DEFAULT 'CONFIRMED_SIMULATED'::character varying NOT NULL,
    "userId" integer NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


--
-- Name: orders_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.orders_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: orders_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.orders_id_seq OWNED BY public.orders.id;


--
-- Name: products; Type: TABLE; Schema: public; Owner: -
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


--
-- Name: products_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.products_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: products_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.products_id_seq OWNED BY public.products.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.users (
    id integer NOT NULL,
    "fullName" character varying(255) NOT NULL,
    email character varying(255) NOT NULL,
    "shippingAddress" character varying(255) NOT NULL,
    "createdAt" timestamp with time zone NOT NULL,
    "updatedAt" timestamp with time zone NOT NULL
);


--
-- Name: users_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.users_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: users_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.users_id_seq OWNED BY public.users.id;


--
-- Name: manufacturers id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.manufacturers ALTER COLUMN id SET DEFAULT nextval('public.manufacturers_id_seq'::regclass);


--
-- Name: orders id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders ALTER COLUMN id SET DEFAULT nextval('public.orders_id_seq'::regclass);


--
-- Name: products id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products ALTER COLUMN id SET DEFAULT nextval('public.products_id_seq'::regclass);


--
-- Name: users id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq'::regclass);


--
-- Data for Name: manufacturers; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.manufacturers (id, name, cif, address, "createdAt", "updatedAt") FROM stdin;
1	NVIDIA	A28459102	Calle de Rosario Pino 14, 28020 Madrid, España	2026-12-01 15:36:17.242+00	2026-12-01 15:36:17.242+00
2	Lenovo	B83910452	Calle de la Princesa 5, 28008 Madrid, España	2026-12-01 15:36:17.242+00	2026-12-01 15:36:17.242+00
3	Rode Microphones	W0429183A	107 Carnarvon St, Silverwater NSW 2128, Australia	2026-12-01 15:36:17.242+00	2026-12-01 15:36:17.242+00
4	Focusrite Audio	W8291047B	Bourne End Business Park, Bucks SL8 5AQ, Reino Unido	2026-12-01 15:36:17.242+00	2026-12-01 15:36:17.242+00
5	ASUS ROG	B87123094	Calle de Orense 34, 28020 Madrid, España	2026-12-01 15:36:17.242+00	2026-12-01 15:36:17.242+00
\.


--
-- Data for Name: orders; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.orders (id, "orderNumber", items, "totalAmount", "estimatedDeliveryMinutes", status, "userId", "createdAt", "updatedAt") FROM stdin;
1	SHC-2026-0001	[{"name": "Rode NT1 Signature Series Condenser Mic", "quantity": 1, "productId": 10, "unitPrice": 169}, {"name": "Focusrite Scarlett Solo 4th Gen", "quantity": 1, "productId": 16, "unitPrice": 139}]	308.00	28	CONFIRMED_SIMULATED	1	2026-12-01 15:36:17.272+00	2026-12-01 15:36:17.272+00
2	SHC-2026-0002	[{"name": "Lenovo LOQ 15 RTX 4060 16GB RAM", "quantity": 1, "productId": 9, "unitPrice": 999}]	999.00	35	CONFIRMED_SIMULATED	2	2026-12-01 15:36:17.272+00	2026-12-01 15:36:17.272+00
3	SHC-2026-0003	[{"name": "ASUS ROG Azoth Wireless Mechanical Keyboard", "quantity": 1, "productId": 22, "unitPrice": 249}]	249.00	19	CONFIRMED_SIMULATED	3	2026-12-01 15:36:17.272+00	2026-12-01 15:36:17.272+00
4	SHC-20261206-2896	[{"name": "NVIDIA GeForce RTX 5090 Founders Edition 32GB", "category": "GPU", "imageUrl": "https://placehold.co/600x400?text=RTX+5090", "quantity": 1, "lineTotal": "2349.00", "productId": 1, "unitPrice": "2349.00"}, {"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}, {"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	5916.00	23	CONFIRMED_SIMULATED	1	2026-12-06 12:57:14.169+00	2026-12-06 12:57:14.169+00
5	SHC-20261206-6129	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	25	CONFIRMED_SIMULATED	1	2026-12-06 13:19:40.598+00	2026-12-06 13:19:40.598+00
6	SHC-20261206-6324	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}, {"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}]	3567.00	30	CONFIRMED_SIMULATED	1	2026-12-06 13:20:45.285+00	2026-12-06 13:20:45.285+00
7	SHC-20261206-5043	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	21	CONFIRMED_SIMULATED	1	2026-12-06 13:34:11.799+00	2026-12-06 13:34:11.799+00
8	SHC-20261206-9469	[{"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}, {"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3567.00	25	CONFIRMED_SIMULATED	1	2026-12-06 13:40:07.016+00	2026-12-06 13:40:07.016+00
9	SHC-20261206-9697	[{"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}, {"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}]	368.00	33	CONFIRMED_SIMULATED	1	2026-12-06 13:47:22.65+00	2026-12-06 13:47:22.65+00
10	SHC-20261206-5773	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	20	CONFIRMED_SIMULATED	1	2026-12-06 13:48:15.696+00	2026-12-06 13:48:15.696+00
11	SHC-20261206-2098	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	35	CONFIRMED_SIMULATED	1	2026-12-06 15:10:10.751+00	2026-12-06 15:10:10.751+00
12	SHC-20261206-2915	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	33	CONFIRMED_SIMULATED	1	2026-12-06 15:13:15.268+00	2026-12-06 15:13:15.268+00
13	SHC-20261206-9198	[{"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}, {"name": "Lenovo Legion Pro 7i RTX 4090 32GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Legion+Pro+7i", "quantity": 1, "lineTotal": "3199.00", "productId": 7, "unitPrice": "3199.00"}]	3368.00	41	CONFIRMED_SIMULATED	1	2026-12-06 15:16:19.597+00	2026-12-06 15:16:19.597+00
14	SHC-20261206-7323	[{"name": "Lenovo ThinkPad P16 Gen 2 Mobile Workstation", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=ThinkPad+P16", "quantity": 1, "lineTotal": "2540.00", "productId": 8, "unitPrice": "2540.00"}, {"name": "Lenovo LOQ 15 RTX 4060 16GB RAM", "category": "Laptop", "imageUrl": "https://placehold.co/600x400?text=Lenovo+LOQ+15", "quantity": 1, "lineTotal": "999.00", "productId": 9, "unitPrice": "999.00"}]	3539.00	27	CONFIRMED_SIMULATED	1	2026-12-06 16:25:50.593+00	2026-12-06 16:25:50.593+00
15	SHC-20261206-1055	[{"name": "NVIDIA GeForce RTX 5090 Founders Edition 32GB", "category": "GPU", "imageUrl": "https://placehold.co/600x400?text=RTX+5090", "quantity": 1, "lineTotal": "2349.00", "productId": 1, "unitPrice": "2349.00"}, {"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}]	2548.00	32	CONFIRMED_SIMULATED	1	2026-12-06 23:30:00.744+00	2026-12-06 23:30:00.744+00
16	SHC-20261206-5546	[{"name": "Focusrite Scarlett 2i2 4th Gen USB Interface", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Scarlett+2i2+4th", "quantity": 1, "lineTotal": "199.00", "productId": 15, "unitPrice": "199.00"}, {"name": "Rode NT1 Signature Series Condenser Mic", "category": "Audio", "imageUrl": "https://placehold.co/600x400?text=Rode+NT1", "quantity": 1, "lineTotal": "169.00", "productId": 10, "unitPrice": "169.00"}]	368.00	27	CONFIRMED_SIMULATED	1	2026-12-06 23:59:41.852+00	2026-12-06 23:59:41.852+00
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.products (id, name, relevance, price, category, description, specs, "imageUrl", "manufacturerId", "createdAt", "updatedAt") FROM stdin;
1	NVIDIA GeForce RTX 5090 Founders Edition 32GB	99	2349.00	GPU	Tarjeta gráfica de referencia para renderizado 3D, entrenamiento local de modelos y gaming 4K.	{"bus": "512-bit", "tdp": "575W", "vram": "32 GB GDDR7"}	https://placehold.co/600x400?text=RTX+5090	1	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
2	NVIDIA RTX 6000 Ada Generation Workstation 48GB	95	6890.00	GPU	Aceleradora profesional para estaciones de trabajo, simulación y cargas de IA intensivas.	{"tdp": "300W", "vram": "48 GB GDDR6 ECC", "cudaCores": 18176}	https://placehold.co/600x400?text=RTX+6000+Ada	1	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
3	NVIDIA GeForce RTX 4080 Super 16GB	91	1099.00	GPU	Alto rendimiento en 1440p/4K y aceleración por hardware para edición y flujos creativos.	{"bus": "256-bit", "tdp": "320W", "vram": "16 GB GDDR6X"}	https://placehold.co/600x400?text=RTX+4080+Super	1	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
4	NVIDIA GeForce RTX 4070 Ti Super 16GB	84	849.00	GPU	Equilibrio sólido entre memoria de vídeo, eficiencia térmica y rendimiento en creadores.	{"bus": "256-bit", "tdp": "285W", "vram": "16 GB GDDR6X"}	https://placehold.co/600x400?text=RTX+4070+Ti+Super	1	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
5	NVIDIA GeForce RTX 4060 8GB Dual	72	319.00	GPU	Opción compacta y de bajo consumo para equipos de entrada y 1080p con DLSS.	{"bus": "128-bit", "tdp": "115W", "vram": "8 GB GDDR6"}	https://placehold.co/600x400?text=RTX+4060	1	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
6	Lenovo ThinkStation P3 Ultra Workstation	93	2790.00	Workstation	Estación de trabajo compacta de alto rendimiento para ingeniería, datos y desarrollo.	{"ram": "64 GB DDR5", "storage": "2 TB NVMe SSD", "formFactor": "SFF Workstation"}	https://placehold.co/600x400?text=ThinkStation+P3+Ultra	2	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
7	Lenovo Legion Pro 7i RTX 4090 32GB RAM	96	3199.00	Laptop	Portátil de gran potencia con pantalla de alta tasa de refresco y refrigeración avanzada.	{"ram": "32 GB DDR5", "display": "16\\" 240Hz QHD+", "storage": "2 TB SSD"}	https://placehold.co/600x400?text=Legion+Pro+7i	2	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
8	Lenovo ThinkPad P16 Gen 2 Mobile Workstation	88	2540.00	Laptop	Portátil profesional pensado para compilación, virtualización y trabajo continuo.	{"ram": "64 GB DDR5", "display": "16\\" IPS", "storage": "1 TB SSD"}	https://placehold.co/600x400?text=ThinkPad+P16	2	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
9	Lenovo LOQ 15 RTX 4060 16GB RAM	76	999.00	Laptop	Portátil versátil para estudio, programación y sesiones de juego sin disparar el presupuesto.	{"ram": "16 GB DDR5", "display": "15.6\\" 144Hz FHD", "storage": "1 TB SSD"}	https://placehold.co/600x400?text=Lenovo+LOQ+15	2	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
10	Rode NT1 Signature Series Condenser Mic	97	169.00	Audio	Micrófono de condensador de diafragma grande con ruido propio ultra bajo para voces.	{"capsule": "1\\" Large Diaphragm", "connection": "XLR", "polarPattern": "Cardioid"}	https://placehold.co/600x400?text=Rode+NT1	3	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
11	Rode PodMic USB Broadcast Dynamic Mic	85	199.00	Audio	Micrófono dinámico con doble conectividad XLR y USB-C para voz, streaming y podcast.	{"dsp": "Built-in APHEX", "connection": "XLR / USB-C", "polarPattern": "Cardioid"}	https://placehold.co/600x400?text=Rode+PodMic+USB	3	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
12	Rode NT5 Matched Pair Small Diaphragm	79	389.00	Audio	Pareja emparejada de condensador de diafragma pequeño para acústica y captura estéreo.	{"capsule": "0.5\\" Condenser", "connection": "XLR", "polarPattern": "Cardioid"}	https://placehold.co/600x400?text=Rode+NT5+Pair	3	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
13	Rode PSA1+ Studio Boom Arm	82	129.00	Audio	Brazo articulado silencioso con gestión de cableado integrado para estudio y escritorio.	{"reach": "940 mm", "maxLoad": "1.2 kg", "threading": "3/8\\" y 5/8\\""}	https://placehold.co/600x400?text=Rode+PSA1+	3	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
14	Rodecaster Duo Integrated Audio Production	90	529.00	Audio	Consola compacta de producción de audio con previos Revolution y pads programables.	{"usb": "Dual USB-C", "preamps": "2x Revolution", "resolution": "24-bit / 96kHz"}	https://placehold.co/600x400?text=Rodecaster+Duo	3	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
15	Focusrite Scarlett 2i2 4th Gen USB Interface	98	199.00	Audio	Interfaz de audio de dos entradas con previos detallados, Air Mode y Auto Gain.	{"inputs": "2x Mic/Line/Inst", "resolution": "24-bit / 192kHz", "phantomPower": "+48V"}	https://placehold.co/600x400?text=Scarlett+2i2+4th	4	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
16	Focusrite Scarlett Solo 4th Gen	89	139.00	Audio	Interfaz compacta de un canal para grabación vocal, guitarra y producción en casa.	{"inputs": "1x Mic + 1x Inst", "resolution": "24-bit / 192kHz", "phantomPower": "+48V"}	https://placehold.co/600x400?text=Scarlett+Solo+4th	4	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
17	Focusrite Scarlett 4i4 4th Gen	86	279.00	Audio	Interfaz de cuatro entradas y cuatro salidas con loopback y routing flexible.	{"midi": "Yes (DIN)", "inputs": "4x Analog Inputs", "resolution": "24-bit / 192kHz"}	https://placehold.co/600x400?text=Scarlett+4i4+4th	4	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
18	Focusrite Clarett+ 2Pre USB-C Interface	87	499.00	Audio	Interfaz de gama superior con previos de baja distorsión y emulación analógica ISA.	{"adat": "Optical Input", "inputs": "2x Mic/Line/Inst", "resolution": "24-bit / 192kHz"}	https://placehold.co/600x400?text=Clarett+2Pre	4	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
19	ASUS ROG Strix GeForce RTX 4090 OC 24GB	94	2199.00	GPU	Ensamblaje de alta gama con disipación de gran tamaño y doble BIOS.	{"tdp": "450W", "vram": "24 GB GDDR6X", "cooling": "Triple Axial-tech"}	https://placehold.co/600x400?text=ROG+Strix+4090	5	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
20	ASUS ROG Swift OLED PG27AQDM 27" 240Hz	92	949.00	Monitor	Monitor OLED QHD a 240 Hz con respuesta instantánea y alto contraste.	{"panel": "27\\" OLED QHD", "refreshRate": "240Hz", "responseTime": "0.03ms"}	https://placehold.co/600x400?text=ROG+Swift+OLED	5	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
21	ASUS ROG Strix X670E-E Gaming WiFi	81	479.00	Motherboard	Placa base ATX con soporte DDR5, PCIe 5.0 y amplia conectividad de almacenamiento.	{"memory": "DDR5", "socket": "AM5", "expansion": "PCIe 5.0 x16"}	https://placehold.co/600x400?text=ROG+X670E-E	5	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
22	ASUS ROG Azoth Wireless Mechanical Keyboard	78	249.00	Peripherals	Teclado mecánico custom 75% con pantalla OLED, junta de silicona y conectividad tri-mode.	{"layout": "75%", "hotSwap": true, "connectivity": "2.4GHz / BT / USB"}	https://placehold.co/600x400?text=ROG+Azoth	5	2026-12-01 15:36:17.254+00	2026-12-01 15:36:17.254+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: -
--

COPY public.users (id, "fullName", email, "shippingAddress", "createdAt", "updatedAt") FROM stdin;
1	Javier Morales	javier.morales@example.com	Calle de Alcalá 142, 28009 Madrid	2026-12-01 15:36:17.265+00	2026-12-01 15:36:17.265+00
2	Lucía Herrera	lucia.herrera@example.com	Paseo de la Castellana 88, 28046 Madrid	2026-12-01 15:36:17.265+00	2026-12-01 15:36:17.265+00
3	Diego Navarro	diego.navarro@example.com	Calle de Serrano 54, 28001 Madrid	2026-12-01 15:36:17.265+00	2026-12-01 15:36:17.265+00
\.


--
-- Name: manufacturers_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.manufacturers_id_seq', 5, true);


--
-- Name: orders_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.orders_id_seq', 16, true);


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.products_id_seq', 22, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: -
--

SELECT pg_catalog.setval('public.users_id_seq', 3, true);


--
-- Name: manufacturers manufacturers_cif_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_cif_key UNIQUE (cif);


--
-- Name: manufacturers manufacturers_name_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_name_key UNIQUE (name);


--
-- Name: manufacturers manufacturers_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.manufacturers
    ADD CONSTRAINT manufacturers_pkey PRIMARY KEY (id);


--
-- Name: orders orders_orderNumber_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "orders_orderNumber_key" UNIQUE ("orderNumber");


--
-- Name: orders orders_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT orders_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: orders orders_userId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.orders
    ADD CONSTRAINT "orders_userId_fkey" FOREIGN KEY ("userId") REFERENCES public.users(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: products products_manufacturerId_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT "products_manufacturerId_fkey" FOREIGN KEY ("manufacturerId") REFERENCES public.manufacturers(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict kZNInkLrgxTbaBQXLnMHS9pmShAiL6Qr4IZDmd1DwFNg42MkmZ1lBtAP1U7Phvo


-- Create orders table
CREATE TABLE IF NOT EXISTS public.orders (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    product TEXT NOT NULL,
    quantity TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('processing', 'shipped', 'customs', 'delivered')),
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    total TEXT NOT NULL,
    tracking_id TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create shipments table
CREATE TABLE IF NOT EXISTS public.shipments (
    id TEXT PRIMARY KEY,
    order_id TEXT REFERENCES public.orders(id) ON DELETE SET NULL,
    origin TEXT NOT NULL,
    destination TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('in_transit', 'customs', 'out_for_delivery', 'delivered')),
    estimated_delivery DATE NOT NULL,
    current_location TEXT NOT NULL,
    carrier TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS (Row Level Security)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shipments ENABLE ROW LEVEL SECURITY;

-- Allow public read/insert access
CREATE POLICY "Allow public read access for orders" ON public.orders FOR SELECT USING (true);
CREATE POLICY "Allow public read access for shipments" ON public.shipments FOR SELECT USING (true);

-- Insert sample seed data for testing
INSERT INTO public.orders (id, user_email, product, quantity, status, date, total, tracking_id)
VALUES 
('ORD-2024-001', 'demo@zoony.com', 'Turkish Cotton Textiles', '500 units', 'shipped', '2024-01-10', '$12,500', 'SHP-001'),
('ORD-2024-002', 'demo@zoony.com', 'Premium Marble Tiles', '200 sqm', 'customs', '2024-01-08', '$8,400', 'SHP-002'),
('ORD-2024-003', 'demo@zoony.com', 'Furniture Set', '25 pieces', 'processing', '2024-01-15', '$15,000', NULL)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.shipments (id, order_id, origin, destination, status, estimated_delivery, current_location, carrier)
VALUES 
('SHP-001', 'ORD-2024-001', 'Istanbul, Turkey', 'Dubai, UAE', 'in_transit', '2024-01-25', 'Mediterranean Sea', 'Maersk'),
('SHP-002', 'ORD-2024-002', 'Izmir, Turkey', 'Riyadh, KSA', 'customs', '2024-01-22', 'Jeddah Port', 'MSC')
ON CONFLICT (id) DO NOTHING;

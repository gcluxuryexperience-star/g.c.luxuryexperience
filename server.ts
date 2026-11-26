import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(__dirname, 'data');
const BOOKINGS_FILE = path.join(DATA_DIR, 'bookings.json');

interface BookingPayload {
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  zone: string;
  eventAddress: string;
  eventDate: string;
  startTime?: string;
  guests: number;
  venueType: string;
  notes?: string;
  items: Array<{ label: string; amount: number }>;
  equipmentSubtotal: number;
  deliveryFee: number;
  grandTotal: number;
  totalWattage: number;
}

interface StoredBooking extends BookingPayload {
  referenceId: string;
  createdAt: string;
  status: string;
}

function readBookings(): StoredBooking[] {
  try {
    if (!fs.existsSync(BOOKINGS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(BOOKINGS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeBookings(bookings: StoredBooking[]): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(bookings, null, 2), 'utf8');
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'gc-sound-events' });
  });

  app.post('/api/bookings', (req, res) => {
    const body = req.body as Partial<BookingPayload> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Μη έγκυρα δεδομένα κράτησης.' });
      return;
    }

    const customerName = String(body.customerName || '').trim();
    const customerPhone = String(body.customerPhone || '').trim();
    const zone = String(body.zone || '').trim();
    const eventAddress = String(body.eventAddress || '').trim();
    const eventDate = String(body.eventDate || '').trim();
    const items = Array.isArray(body.items) ? body.items : [];

    if (customerName.length < 2) {
      res.status(400).json({ error: 'Παρακαλούμε συμπληρώστε το ονοματεπώνυμό σας.' });
      return;
    }
    if (customerPhone.length < 8) {
      res.status(400).json({ error: 'Παρακαλούμε συμπληρώστε έγκυρο τηλέφωνο επικοινωνίας.' });
      return;
    }
    if (eventAddress.length < 4) {
      res.status(400).json({ error: 'Παρακαλούμε συμπληρώστε τη διεύθυνση του event.' });
      return;
    }
    if (items.length === 0) {
      res.status(400).json({ error: 'Επιλέξτε τουλάχιστον ένα πακέτο ή πρόσθετο εξοπλισμό.' });
      return;
    }

    const sanitizedItems = items.slice(0, 20).map((item) => ({
      label: String(item.label || '').slice(0, 120),
      amount: Math.max(0, Number(item.amount || 0)),
    }));

    const equipmentSubtotal = sanitizedItems.reduce((sum, item) => sum + item.amount, 0);
    const deliveryFee = equipmentSubtotal >= 150 ? 0 : 30;
    const grandTotal = equipmentSubtotal + deliveryFee;

    const existing = readBookings();
    const seq = 1040 + existing.length + 1;
    const referenceId = `GC-${new Date().getFullYear()}-${seq}`;

    const record: StoredBooking = {
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'Επιβεβαιωμένο Αίτημα',
      customerName: customerName.slice(0, 100),
      customerPhone: customerPhone.slice(0, 30),
      customerEmail: String(body.customerEmail || '').trim().slice(0, 120),
      zone: zone.slice(0, 80) || 'Κέντρο Αθήνας',
      eventAddress: eventAddress.slice(0, 200),
      eventDate: eventDate.slice(0, 30) || 'Θα οριστεί',
      startTime: String(body.startTime || '').trim().slice(0, 20),
      guests: Math.max(15, Math.min(500, Number(body.guests || 80))),
      venueType: body.venueType === 'outdoor' ? 'outdoor' : 'indoor',
      notes: String(body.notes || '').trim().slice(0, 600),
      items: sanitizedItems,
      equipmentSubtotal,
      deliveryFee,
      grandTotal,
      totalWattage: Math.max(0, Number(body.totalWattage || 0)),
    };

    existing.unshift(record);
    writeBookings(existing.slice(0, 200));

    res.status(201).json({ booking: record });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`G.C. Sound & Events server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

export const demoClients = [
  {
    id: 'demo-1',
    name: 'María Fernández',
    email: 'maria.fernandez@email.com',
    phone: '+591 70012345',
    address: 'Av. Cristo Redentor 120, Equipetrol',
    role: 'client',
    location: { latitude: -17.769, longitude: -63.165 },
    createdAt: { seconds: 1704067200 },
    technicianId: 'tech-1',
  },
  {
    id: 'demo-2',
    name: 'Carlos Mendoza',
    email: 'carlos.mendoza@email.com',
    phone: '+591 70123456',
    address: 'Calle Sucre 45, Centro',
    role: 'client',
    location: { latitude: -17.786, longitude: -63.182 },
    createdAt: { seconds: 1706745600 },
    technicianId: 'tech-1',
  },
  {
    id: 'demo-3',
    name: 'Ana Gutiérrez',
    email: 'ana.gutierrez@email.com',
    phone: '+591 70234567',
    address: 'Zona Norte, Av. Banzer Km 8',
    role: 'client',
    location: { latitude: -17.755, longitude: -63.175 },
    createdAt: { seconds: 1709251200 },
    technicianId: 'tech-2',
  },
];

export const demoDevices = [
  {
    id: 'WATI-001',
    userId: 'demo-1',
    name: 'Sensor sala principal',
    status: 'active',
    location: { latitude: -17.769, longitude: -63.165 },
    installedAt: { seconds: 1704067200 },
  },
  {
    id: 'WATI-002',
    userId: 'demo-2',
    name: 'Monitor cocina',
    status: 'active',
    location: { latitude: -17.786, longitude: -63.182 },
    installedAt: { seconds: 1706745600 },
  },
  {
    id: 'WATI-003',
    userId: 'demo-3',
    name: 'Sensor exterior',
    status: 'maintenance',
    location: { latitude: -17.755, longitude: -63.175 },
    installedAt: { seconds: 1709251200 },
  },
];

export const demoUser = {
  uid: 'demo-admin',
  email: 'admin@wati.demo',
  displayName: 'Admin Demo',
  role: 'admin',
};

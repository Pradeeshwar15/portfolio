import AdminPasscodeGate from './AdminPasscodeGate';
import AdminPanel from './AdminPanel';
import '../../styles/admin.css';

export default function AdminWorkspace({ onExitAdmin }) {
  return (
    <AdminPasscodeGate onExitAdmin={onExitAdmin}>
      {({ onLock }) => <AdminPanel onExitAdmin={onExitAdmin} onLock={onLock} />}
    </AdminPasscodeGate>
  );
}

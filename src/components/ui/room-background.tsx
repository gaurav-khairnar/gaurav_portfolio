'use client';

export default function RoomBackground() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      background: '#FFFFFF',
      overflow: 'hidden',
      pointerEvents: 'none'
    }}>
    </div>
  );
}

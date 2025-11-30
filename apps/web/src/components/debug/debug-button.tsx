import { Button } from '@mantine/core';
import { showNotification } from '@mantine/notifications';
import { IconSearch } from '@tabler/icons-react';

export function DebugCalibreButton() {
  const handleDebug = async () => {
    try {
      const res = await fetch('/api/calibre');
      const data = await res.json();

      console.log('Calibre Debug Response:', data);

      showNotification({
        title: 'Debug Success',
        message: '已触发 Calibre Debug 请求（查看控制台）',
        color: 'green',
        icon: <IconSearch size={18} />,
      });
    } catch (err: any) {
      showNotification({
        title: 'Debug Failed',
        message: err.message ?? '请求失败',
        color: 'red',
      });
    }
  };

  return (
    <Button leftSection={<IconSearch size={18} />} onClick={handleDebug}>
    </Button>
  );
}
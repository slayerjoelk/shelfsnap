import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import type { EncodingType } from 'expo-file-system/src/ExpoFileSystem.types';
import * as Sharing from 'expo-sharing';
import { InventoryItem } from './types';

export async function exportToCSV(items: InventoryItem[]): Promise<void> {
  if (items.length === 0) {
    throw new Error('No items to export');
  }

  // Header
  const header = 'Name,Category,Quantity,Location,Notes,Created At';

  // Rows
  const rows = items.map((item) => {
    const name = escapeCsv(item.name);
    const category = escapeCsv(item.category);
    const location = escapeCsv(item.location || '');
    const notes = escapeCsv(item.notes || '');
    const created = escapeCsv(item.createdAt);
    return `${name},${category},${item.quantity},${location},${notes},${created}`;
  });

  const csv = [header, ...rows].join('\n');

  const filename = `shelfsnap_export_${new Date().toISOString().slice(0, 10)}.csv`;
  // @ts-ignore — expo-file-system exports differ between platforms
  const filepath = FileSystem.documentDirectory + filename;

  // @ts-ignore
  await FileSystem.writeAsStringAsync(filepath, csv, {
    // @ts-ignore
    encoding: FileSystem.EncodingType.UTF8,
  });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(filepath, {
      mimeType: 'text/csv',
      dialogTitle: 'Share ShelfSnap Export',
    });
  } else {
    // Fallback for web
    console.log('Sharing not available, file at:', filepath);
  }
}

function escapeCsv(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

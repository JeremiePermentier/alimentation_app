import { prepareZXingModule, readBarcodes } from 'zxing-wasm/reader';
import wasmUrl from 'zxing-wasm/reader/zxing_reader.wasm?url';
import { cleanBarcode } from './domain/products';

// Le lecteur est servi avec l'application, et non depuis un service tiers.
prepareZXingModule({ overrides: { locateFile: (path: string, prefix: string) => (path.endsWith('.wasm') ? wasmUrl : prefix + path) } });

export async function readBarcode(image: ImageData): Promise<string | null> {
  const [result] = await readBarcodes(image, { formats: ['EAN13', 'EAN8', 'UPCA'], tryHarder: true, maxNumberOfSymbols: 1 });
  return result ? cleanBarcode(result.text) : null;
}

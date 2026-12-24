import { isElectronShell } from '@/lib/desktopRuntime';

export function compactFooterMenu(event: MouseEvent | KeyboardEvent): 'all' | 'sheet' {
    if (!isElectronShell()) return 'sheet';
    if ('pointerType' in event && event.pointerType) return event.pointerType === 'mouse' ? 'all' : 'sheet';
    return event.detail === 0 ? 'all' : 'sheet';
}

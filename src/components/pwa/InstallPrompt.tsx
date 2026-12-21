'use client';

import { useEffect, useState } from 'react';
import { Share, X } from 'lucide-react';
import { Button } from '@/components/ui';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
}

const DISMISSED_KEY = 'gamecenter:v1:install-dismissed';

export function InstallPrompt() {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISSED_KEY) !== null;
    } catch {
      // Sem armazenamento: apenas mostra o convite de novo na próxima visita.
    }
    if (standalone || dismissed) return;

    // O iPad se identifica como Mac, mas é o único "Mac" com toque.
    const isIos =
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    setShowIosHelp(isIos);

    function onPrompt(event: Event) {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    }
    function onInstalled() {
      setInstallEvent(null);
    }
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (!installEvent && !showIosHelp) return null;

  function dismiss() {
    setInstallEvent(null);
    setShowIosHelp(false);
    try {
      localStorage.setItem(DISMISSED_KEY, '1');
    } catch {
      // Sem armazenamento: o convite só some nesta visita.
    }
  }

  async function install() {
    // O navegador só aceita usar cada evento uma vez.
    setInstallEvent(null);
    await installEvent?.prompt();
  }

  return (
    <div className="flex items-center gap-2 rounded-2xl bg-surface py-1.5 pl-4 pr-1.5">
      {installEvent ? (
        <>
          <p className="flex-1 text-sm">Tenha os jogos na tela inicial.</p>
          <Button onClick={() => void install()}>Instalar</Button>
        </>
      ) : (
        <p className="flex-1 py-1.5 text-sm leading-relaxed">
          Para instalar, toque em Compartilhar <Share className="inline size-4 align-text-bottom" /> e
          depois em Adicionar à Tela de Início.
        </p>
      )}
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dispensar"
        className="flex size-11 shrink-0 items-center justify-center text-muted"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

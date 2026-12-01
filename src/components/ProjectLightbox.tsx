import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePortfolio } from '../context/PortfolioContext';

interface PreviewImage {
  src: string;
  alt: string;
}

export default function ProjectLightbox() {
  const { lang } = usePortfolio();
  const fa = lang === 'fa';

  const [image, setImage] = useState<PreviewImage | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleImageClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) return;

      const target = event.target;

      const galleryLink = target.closest<HTMLAnchorElement>(
        '.projects-section .bardia-shot a, .certificate-section a[data-ar-certificate-preview]'
      );

      const cover = target.closest<HTMLElement>(
        '.projects-section .project-art'
      );

      const source = galleryLink || cover;

      if (!source) return;

      const img =
        source.querySelector<HTMLImageElement>('img') ||
        source.closest('.credential-card')
          ?.querySelector<HTMLImageElement>('.credential-image img');

      if (!img) return;

      const src = galleryLink?.href || img.currentSrc || img.src;

      if (!src) return;

      event.preventDefault();

      triggerRef.current =
        galleryLink || cover?.querySelector('img') || null;

      setImage({
        src,
        alt: img.alt || ''
      });
    }

    function handleKeyboard(event: KeyboardEvent) {
      if (event.key !== 'Enter' && event.key !== ' ') return;

      const target = event.target;

      if (!(target instanceof HTMLImageElement)) return;

      if (!target.matches('.projects-section .project-art img')) {
        return;
      }

      event.preventDefault();
      target.click();
    }

    function prepareCovers() {
      document.querySelectorAll<HTMLImageElement>(
        '.projects-section .project-art img'
      ).forEach(img => {
        if (img.dataset.arPreviewReady === 'true') return;

        img.dataset.arPreviewReady = 'true';
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-haspopup', 'dialog');
      });
    }

    prepareCovers();

    const observer = new MutationObserver(prepareCovers);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    document.addEventListener('click', handleImageClick);
    document.addEventListener('keydown', handleKeyboard);

    return () => {
      observer.disconnect();

      document.removeEventListener('click', handleImageClick);
      document.removeEventListener('keydown', handleKeyboard);

      document.querySelectorAll<HTMLImageElement>(
        '[data-ar-preview-ready="true"]'
      ).forEach(img => {
        delete img.dataset.arPreviewReady;
        img.removeAttribute('tabindex');
        img.removeAttribute('role');
        img.removeAttribute('aria-haspopup');
      });
    };
  }, []);

  useEffect(() => {
    if (!image) return;

    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    if (!dialog.open) {
      dialog.showModal();
    }

    closeRef.current?.focus();

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [image]);

  function closePreview() {
    setImage(null);
  }

  if (!image) return null;

  return createPortal(
    <dialog
      ref={dialogRef}
      className="ar-image-lightbox"
      aria-label={fa ? 'نمایش تصویر' : 'Image preview'}
      onCancel={event => {
        event.preventDefault();
        closePreview();
      }}
      onClick={event => {
        if (event.target === event.currentTarget) {
          closePreview();
        }
      }}
    >
      <div className="ar-lightbox-toolbar" dir="ltr">
        <span className="ar-lightbox-label">
          IMAGE PREVIEW
        </span>

        <button
          ref={closeRef}
          type="button"
          className="ar-lightbox-close"
          onClick={closePreview}
          aria-label={fa ? 'بستن تصویر' : 'Close image'}
          title={fa ? 'بستن تصویر' : 'Close image'}
        >
          <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6L18 18M18 6L6 18"/>
          </svg>
        </button>
      </div>

      <figure className="ar-lightbox-figure">
        <img
          src={image.src}
          alt={image.alt}
          className="ar-lightbox-image"
          draggable={false}
        />

        {image.alt && (
          <figcaption className="ar-lightbox-caption">
            {image.alt}
          </figcaption>
        )}
      </figure>

      <div className="ar-lightbox-hint">
        {fa
          ? 'برای خروج، ضربدر یا کلید Esc را بزنید.'
          : 'Press Esc or the close button to exit.'}
      </div>
    </dialog>,
    document.body
  );
}
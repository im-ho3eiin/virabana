import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type GalleryImage = { src: string; alt: string };
export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const close = () => { dialogRef.current?.close(); setActive(null); openButtonRef.current?.focus(); };
  useEffect(() => {
    const dialog = dialogRef.current;
    if (active !== null && dialog && !dialog.open) dialog.showModal();
  }, [active]);
  const move = (step: number) => setActive((current) => current === null ? 0 : (current + step + images.length) % images.length);
  return <>
    <div className="gallery-grid">{images.map((image, index) => <button className={`gallery-image gallery-image-${index + 1}`} key={image.src} type="button" aria-label={`نمایش تصویر ${index + 1}: ${image.alt}`} onClick={(event) => { openButtonRef.current = event.currentTarget; setActive(index); }}><img src={image.src} alt={image.alt} loading="lazy" width="1000" height="760" /><span className="gallery-index" dir="ltr">0{index + 1}</span></button>)}</div>
    <dialog className="gallery-dialog" ref={dialogRef} aria-label="گالری تصاویر" onCancel={(event) => { event.preventDefault(); close(); }} onClick={(event) => { if (event.target === dialogRef.current) close(); }} onKeyDown={(event) => { if (event.key === "ArrowLeft") move(1); if (event.key === "ArrowRight") move(-1); }}>
      {active !== null && <div className="lightbox-content"><div className="lightbox-top"><span dir="ltr">{String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</span><button type="button" className="icon-button lightbox-close" onClick={close} aria-label="بستن گالری"><X /></button></div><button className="lightbox-arrow lightbox-prev" type="button" onClick={() => move(-1)} aria-label="تصویر قبلی"><ChevronRight /></button><img src={images[active].src} alt={images[active].alt} /><button className="lightbox-arrow lightbox-next" type="button" onClick={() => move(1)} aria-label="تصویر بعدی"><ChevronLeft /></button><p>{images[active].alt}</p></div>}
    </dialog>
  </>;
}
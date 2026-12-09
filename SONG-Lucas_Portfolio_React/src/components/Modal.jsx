import { useEffect, useRef } from 'react';

// Enveloppe un <dialog> natif : ouvert quand "open" est vrai,
// fermé par Échap, par un clic sur le fond ou par onClose.
export default function Modal({ open, onClose, className, children, ...rest }) {
    const ref = useRef(null);

    useEffect(() => {
        const dialog = ref.current;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            className={className}
            onClose={onClose}
            onClick={e => { if (e.target === ref.current) onClose(); }}
            {...rest}
        >
            {children}
        </dialog>
    );
}

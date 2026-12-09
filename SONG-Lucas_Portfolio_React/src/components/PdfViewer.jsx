import Modal from './Modal.jsx';

export default function PdfViewer({ pdf, onClose }) {
    return (
        <Modal open={pdf !== null} onClose={onClose} className="viewer">
            <div className="viewer-bar">
                <h3>{pdf?.title}</h3>
                <a href={pdf?.src ?? '#'} target="_blank" rel="noopener">Ouvrir dans un onglet</a>
                <button type="button" className="theme-toggle" onClick={onClose}>Fermer</button>
            </div>
            {/* L'iframe n'est rendue que si un PDF est ouvert (libère le document à la fermeture) */}
            {pdf && <iframe src={pdf.src} title="Document PDF" />}
        </Modal>
    );
}

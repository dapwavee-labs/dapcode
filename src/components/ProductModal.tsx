import React, { useEffect } from 'react';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import type { ProductItem } from '../data/catalog';
import { ProductMockup } from './ProductVisuals';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose, onOpenAuth }) => {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-product-title" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className={`status-pill ${product.status === 'released' ? 'is-released' : ''}`}>
              {product.statusLabel}
            </span>
            <h3 id="modal-product-title" className="modal-title">
              {product.name}
            </h3>
            <p className="modal-cat">{product.category}</p>
          </div>
          <button type="button" className="ibtn" onClick={onClose} aria-label="Tutup detail produk">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-preview">
            <ProductMockup variant={product.mockupVariant} />
          </div>

          <p className="modal-summary">{product.summary}</p>

          <div className="modal-grid">
            <div>
              <h4>Fitur Utama</h4>
              <ul className="modal-list">
                {product.features.map((f) => (
                  <li key={f}>
                    <Check size={14} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Teknologi &amp; Paket</h4>
              <div className="modal-tags">
                {product.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <ul className="modal-list" style={{ marginTop: 14 }}>
                {product.deliverables.map((d) => (
                  <li key={d}>
                    <Check size={14} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="modal-audience">
            <strong>Target Pengguna:</strong> {product.audience}
          </p>

          <div className="modal-release-box">
            <p>{product.releaseNote}</p>
            <div className="modal-actions">
              {product.demoUrl && (
                <a className="btn btn--inv" href={product.demoUrl} target="_blank" rel="noreferrer">
                  Buka Live Demo <ExternalLink size={14} />
                </a>
              )}
              {product.checkoutUrl ? (
                <a className="btn btn--inv" href={product.checkoutUrl} target="_blank" rel="noreferrer">
                  Buy Now (Lynk.id) <ArrowUpRight size={15} />
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--line"
                  onClick={() => {
                    onClose();
                    onOpenAuth('signup');
                  }}
                >
                  Daftar untuk Akses Pembelian
                </button>
              )}
              <button type="button" className="btn btn--line" onClick={onClose}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

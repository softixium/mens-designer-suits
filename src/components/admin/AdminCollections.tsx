import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { Collection, Product } from '../../types/store';

interface AdminCollectionsProps {
  collections: Collection[];
  products: Product[];
  onSaveCollection: (collection: Collection) => void;
  onDeleteCollection: (collectionId: string) => void;
}

export const AdminCollections: React.FC<AdminCollectionsProps> = ({
  collections,
  products,
  onSaveCollection,
  onDeleteCollection,
}) => {
  const [editing, setEditing] = useState<Collection | null>(null);
  const [error, setError] = useState('');
  const [deleteBlockedId, setDeleteBlockedId] = useState<string | null>(null);

  const openNew = () => {
    setError('');
    setEditing({
      id: `col-${Date.now()}`,
      name: '',
      slug: '',
      season: 'Capsule Edition',
      description: '',
      featured: true,
      sortOrder: collections.length + 1,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.name.trim()) {
      setError('Collection name is required.');
      return;
    }

    const slug =
      editing.slug.trim() ||
      editing.name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');

    onSaveCollection({
      ...editing,
      name: editing.name.trim(),
      slug,
    });
    setEditing(null);
  };

  const handleDeleteAttempt = (colId: string) => {
    const linked = products.filter((p) => p.collectionId === colId).length;
    if (linked > 0) {
      setDeleteBlockedId(colId);
      return;
    }
    onDeleteCollection(colId);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#141413]">Manage Collections</h2>
          <p className="text-xs text-[#5C5A55] mt-1">
            Organize suit categories, season tags, and short descriptions shown on the website.
          </p>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] text-[#F7F5F2] text-xs font-medium hover:bg-[#2B2A27] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>New Collection</span>
        </button>
      </div>

      <div className="bg-white border border-neutral-200 divide-y divide-neutral-200">
        {collections
          .slice()
          .sort((a, b) => a.sortOrder - b.sortOrder)
          .map((col) => {
            const count = products.filter((p) => p.collectionId === col.id).length;
            return (
              <div
                key={col.id}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-xs text-[#5C5A55] mb-1">
                    <span>{col.season}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {count} {count === 1 ? 'suit' : 'suits'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Order #{col.sortOrder}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#141413]">{col.name}</h3>
                  <p className="text-xs text-[#5C5A55] mt-1 max-w-2xl">{col.description}</p>
                  {deleteBlockedId === col.id && (
                    <p className="text-xs text-[#B91C1C] mt-2">
                      Cannot delete while {count} {count === 1 ? 'suit is' : 'suits are'} assigned to this collection. Reassign those suits first.
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label={`Edit ${col.name}`}
                    onClick={() => {
                      setError('');
                      setDeleteBlockedId(null);
                      setEditing({ ...col });
                    }}
                    className="px-3 py-1.5 border border-neutral-300 text-xs font-medium text-[#141413] hover:bg-neutral-50 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Delete ${col.name}`}
                    onClick={() => handleDeleteAttempt(col.id)}
                    className="p-1.5 text-[#5C5A55] hover:text-[#B91C1C] cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
      </div>

      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-editor-title"
          className="fixed inset-0 z-50 bg-[#141413]/55 flex items-center justify-center p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="bg-white w-full max-w-lg border border-neutral-300 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-neutral-200">
              <h3 id="collection-editor-title" className="text-base font-bold text-[#141413]">
                {collections.some((c) => c.id === editing.id)
                  ? 'Edit Collection'
                  : 'Create Collection'}
              </h3>
              <button
                type="button"
                aria-label="Close collection editor"
                onClick={() => setEditing(null)}
                className="p-1 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              {error && (
                <p role="alert" className="text-[#B91C1C] bg-[#FEE2E2] px-3 py-2">
                  {error}
                </p>
              )}

              <div>
                <label htmlFor="col-name" className="block text-[#5C5A55] mb-1">
                  Collection Name *
                </label>
                <input
                  id="col-name"
                  type="text"
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="col-season" className="block text-[#5C5A55] mb-1">
                    Season / Capsule Label
                  </label>
                  <input
                    id="col-season"
                    type="text"
                    value={editing.season}
                    onChange={(e) => setEditing({ ...editing, season: e.target.value })}
                    className="w-full px-3 py-2 border border-neutral-300"
                  />
                </div>
                <div>
                  <label htmlFor="col-order" className="block text-[#5C5A55] mb-1">
                    Display Order
                  </label>
                  <input
                    id="col-order"
                    type="number"
                    min={1}
                    value={editing.sortOrder}
                    onChange={(e) =>
                      setEditing({ ...editing, sortOrder: Math.max(1, Number(e.target.value)) })
                    }
                    className="w-full px-3 py-2 border border-neutral-300 tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="col-desc" className="block text-[#5C5A55] mb-1">
                  Short Description
                </label>
                <textarea
                  id="col-desc"
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="w-full px-3 py-2 border border-neutral-300"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="px-4 py-2 border border-neutral-300 font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#141413] text-[#F7F5F2] font-medium cursor-pointer"
                >
                  Save Collection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

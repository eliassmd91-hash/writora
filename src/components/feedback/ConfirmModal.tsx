"use client";

import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/feedback/Modal";

export interface ConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void | Promise<void>;
}

export function ConfirmModal({
  open,
  onOpenChange,
  title = "Are you sure?",
  description = "This action cannot be undone.",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  loading = false,
  onConfirm,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      size="sm"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            {cancelLabel}
          </Button>
          <Button
            loading={loading}
            onClick={onConfirm}
            className={
              destructive
                ? "bg-rose-500 text-white hover:bg-rose-400"
                : undefined
            }
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex gap-4">
        <div className="grid size-11 shrink-0 place-items-center rounded-2xl border border-amber-300/20 bg-amber-300/[0.08] text-amber-200">
          <AlertTriangle className="size-5" />
        </div>

        <div className="space-y-2">
          <p className="text-sm leading-6 text-slate-400">
            {description}
          </p>
          {destructive ? (
            <p className="text-xs font-medium text-rose-300">
              This is a destructive action.
            </p>
          ) : null}
        </div>
      </div>
    </Modal>
  );
}

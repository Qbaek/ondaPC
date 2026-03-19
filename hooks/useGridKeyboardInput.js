// hooks/useGridKeyboardInput.js
import { useEffect } from "react";

export const useGridKeyboardInput = (ref, editableColumns = []) => {
  useEffect(() => {
    const gridInstance = ref.current?.getInstance();
    const gridElement = gridInstance?.el;

    if (!gridInstance || !gridElement) return;

    let isEditing = false;
    let firstKeyData = null;

    const isEditableCell = (cell) =>
      !!cell && editableColumns.includes(cell.columnName);

    const handleEditingStart = (ev) => {
      const waitForEditor = () => {
        const editorLayer = gridElement.querySelector(
          ".tui-grid-layer-editing"
        );
        if (editorLayer) {
          const input = editorLayer.querySelector("input");
          if (input && input.offsetWidth > 0) {
            input.focus();

            if (firstKeyData) {
              input.value = firstKeyData;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              input.setSelectionRange(input.value.length, input.value.length);
              firstKeyData = null;
            }
            return;
          }
        }
        requestAnimationFrame(waitForEditor);
      };

      waitForEditor();
    };

    const handleCompositionStart = (e) => {
      if (isEditing) {
        const input = gridElement.querySelector(
          ".tui-grid-layer-editing input"
        );
        if (input) {
          if (
            input.selectionStart === 0 &&
            input.selectionEnd === input.value.length &&
            input.value.length > 0
          ) {
            input.setSelectionRange(input.value.length, input.value.length);
          }
        }
        return;
      }

      const focusedCell = gridInstance.getFocusedCell();
      if (isEditableCell(focusedCell)) {
        isEditing = true;
        gridInstance.startEditing(focusedCell.rowKey, focusedCell.columnName);

        setTimeout(() => {
          const editorLayer = gridElement.querySelector(
            ".tui-grid-layer-editing"
          );
          if (editorLayer) {
            const input = editorLayer.querySelector("input");
            if (input) {
              input.focus();
              input.setSelectionRange(input.value.length, input.value.length);
            }
          }
        }, 0);
      }
    };

    const handleCompositionUpdate = (e) => {
      // 한글 조합 중 처리 (필요시 로직 추가)
    };

    const handleCompositionEnd = (e) => {
      // 한글 입력 완료 처리 (필요시 로직 추가)
    };

    const handleKeydown = (e) => {
      if (e.isComposing) {
        return;
      }

      const isImeSignal =
        e.key === "Process" || e.key === "Unidentified" || e.keyCode === 229;

      if (isImeSignal) {
        if (!isEditing) {
          const focusedCell = gridInstance.getFocusedCell();
          if (isEditableCell(focusedCell)) {
            if (e.key && e.key !== "Process" && e.key !== "Unidentified") {
              firstKeyData = e.key;
            }

            isEditing = true;
            gridInstance.startEditing(
              focusedCell.rowKey,
              focusedCell.columnName
            );
          }
        }
        return;
      }

      const isEditableKey =
        e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;

      if (!isEditableKey || isEditing) return;

      const focusedCell = gridInstance.getFocusedCell();

      if (focusedCell && editableColumns.includes(focusedCell.columnName)) {
        firstKeyData = e.key;
        isEditing = true;

        gridInstance.startEditing(focusedCell.rowKey, focusedCell.columnName);

        setTimeout(() => {
          const editorLayer = gridElement.querySelector(
            ".tui-grid-layer-editing"
          );
          if (editorLayer) {
            const input = editorLayer.querySelector("input");
            if (input) {
              input.focus();
              input.value = e.key;
              input.dispatchEvent(new Event("input", { bubbles: true }));
              input.setSelectionRange(input.value.length, input.value.length);
            }
          }
        }, 0);
      }
    };

    const handleEditingStop = () => {
      isEditing = false;
      firstKeyData = null;
    };

    // 이벤트 리스너 등록
    gridElement.addEventListener("keydown", handleKeydown);
    gridElement.addEventListener(
      "compositionstart",
      handleCompositionStart,
      true
    );
    gridElement.addEventListener(
      "compositionupdate",
      handleCompositionUpdate,
      true
    );
    gridElement.addEventListener("compositionend", handleCompositionEnd, true);
    gridInstance.on("editingStart", handleEditingStart);
    gridInstance.on("editingFinish", handleEditingStop);

    // 클린업 함수
    return () => {
      gridElement.removeEventListener("keydown", handleKeydown);
      gridElement.removeEventListener(
        "compositionstart",
        handleCompositionStart,
        true
      );
      gridElement.removeEventListener(
        "compositionupdate",
        handleCompositionUpdate,
        true
      );
      gridElement.removeEventListener(
        "compositionend",
        handleCompositionEnd,
        true
      );

      const instance = ref.current?.getInstance?.();
      if (instance) {
        instance.off("editingStart", handleEditingStart);
        instance.off("editingFinish", handleEditingStop);
      }
    };
  }, [ref, editableColumns]);
};

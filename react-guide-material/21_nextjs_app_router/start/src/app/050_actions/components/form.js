'use client';

import { createItem } from "@/actions/createItem";
import { useState, useEffect } from "react";
import { useFormState } from "react-dom";

export default function ArticleForm({ onSuccess }) {
  const [newId, setNewId] = useState('');
  const [newTitle, setNewTitle] = useState('');

  const [state, createItemAction] = useFormState(createItem, { msg: null, success: false });

  // 成功時にフォームをリセットし、親コンポーネントに通知
  useEffect(() => {
    if (state.success && state.msg) {
      setNewId('');
      setNewTitle('');
      if (onSuccess) {
        onSuccess();
      }
    }
  }, [state.success, state.msg, onSuccess]);

  return (
    <form action={createItemAction}>
      <div>
        <label>
          {" "}
          Id:
          <input type="number" name="id" value={newId} onChange={(e) => setNewId(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          {" "}
          Title:
          <input name="title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        </label>
      </div>
      <button type="submit">送信</button>
      {state.msg && (
        <div style={{ 
          color: state.success ? 'green' : 'red',
          marginTop: '10px',
          padding: '8px',
          border: `1px solid ${state.success ? 'green' : 'red'}`,
          borderRadius: '4px'
        }}>
          {state.msg}
        </div>
      )}
    </form>
  );
}

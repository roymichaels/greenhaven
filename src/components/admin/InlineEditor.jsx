import React, { useState, useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

export default function InlineEditor({ 
  value, 
  onSave, 
  onCancel, 
  type = "text", 
  className = "",
  multiline = false
}) {
  const [editValue, setEditValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, []);

  const handleSave = () => {
    onSave(editValue);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  return (
    <div className="flex items-center gap-2 w-full">
      {multiline ? (
        <Textarea
          ref={inputRef}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`${className} min-h-[60px] text-sm bg-zinc-800 border-zinc-700`}
          rows={2}
        />
      ) : (
        <Input
          ref={inputRef}
          type={type}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave} // Save on blur
          className={`${className} text-sm h-10 bg-zinc-800 border-zinc-700`}
        />
      )}
      
      {/* Hide buttons for a cleaner, blur-to-save experience */}
      {/* 
      <div className="flex gap-1">
        <Button onClick={handleSave} size="sm" variant="outline" className="h-8 px-2">
          <Check className="w-3 h-3 text-green-500" />
        </Button>
        <Button onClick={onCancel} size="sm" variant="outline" className="h-8 px-2">
          <X className="w-3 h-3 text-red-500" />
        </Button>
      </div>
      */}
    </div>
  );
}
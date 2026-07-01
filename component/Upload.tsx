import { UploadIcon, CheckCircle2, ImageIcon } from "lucide-react";
import React, { useState } from "react";
import { useOutletContext } from "react-router";
import { PROGRESS_INTERVAL_MS, PROGRESS_INCREMENT, REDIRECT_DELAY_MS } from "../lib/constants";

interface UploadProps {
    onComplete?: (base64Data: string) => void;
}

const Upload = ({ onComplete }: UploadProps) =>{
    const[Dragging,setIsDragging] = useState(false);
    const[progress,setProgress] = useState(0);
    const[file,setFile] = useState<File | null>(null);
    const[error,setError] = useState<string | null>(null);
    const { isSignedIn } = useOutletContext<AuthContext>()

    const processFile = (selectedFile: File) => {
        if (!isSignedIn) return;
        setError(null);

        const validTypes = ['image/png', 'image/jpeg', 'image/jpg'];
        if (!validTypes.includes(selectedFile.type)) {
            setError("Invalid file type. Only PNG and JPG are allowed.");
            return;
        }

        const maxSize = 10 * 1024 * 1024; // 10MB
        if (selectedFile.size > maxSize) {
            setError("File size exceeds the 10MB limit.");
            return;
        }

        setFile(selectedFile);
        setProgress(0);

        const reader = new FileReader();
        reader.onload = (e) => {
            const base64Data = e.target?.result as string;
            
            const interval = setInterval(() => {
                setProgress((prev) => {
                    const next = prev + PROGRESS_INCREMENT;
                    if (next >= 100) {
                        clearInterval(interval);
                        setTimeout(() => {
                            if (onComplete) onComplete(base64Data);
                        }, REDIRECT_DELAY_MS);
                        return 100;
                    }
                    return next;
                });
            }, PROGRESS_INTERVAL_MS);
        };
        reader.readAsDataURL(selectedFile);
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        if (isSignedIn) setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (!isSignedIn) return;
        
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFile(e.dataTransfer.files[0]);
        }
    };

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!isSignedIn) return;
        
        if (e.target.files && e.target.files.length > 0) {
            processFile(e.target.files[0]);
        }
    };

    return (
        <div className="upload">
            <div className="dropzone">
                {!file ? (
                    <div 
                        className={`dropzone ${Dragging ? 'is-dragging' : ''}`}
                        onDragOver={onDragOver}
                        onDragLeave={onDragLeave}
                        onDrop={onDrop}
                    >
                        <input 
                            type="file" 
                            className="drop-input" 
                            accept=".png,.jpg,.jpeg" 
                            disabled={!isSignedIn} 
                            onChange={onChange}
                        />
                        <div className="flex flex-row items-center gap-4 pointer-events-none p-4">
                            <UploadIcon size={28} className="text-black stroke-[2px]"/>
                            <div className="flex flex-col items-start text-left">
                                <p className="text-[15px] text-black">
                                    {!isSignedIn ? 'Please sign in to upload' : 'Click to upload or drag and drop'}
                                </p>
                                <p className="text-[14px] text-black mt-1">
                                    {error ? (
                                        <span className="text-red-500">{error}</span>
                                    ) : (
                                        "Supports PNG, JPG, and JPEG formats up to 10MB."
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="upload-status">
                        <div className="status-content">
                            <div className="status-icon">
                                {progress === 100 ? (
                                    <CheckCircle2 className="check" />
                                ) : (
                                    <ImageIcon className="image" />
                                )}
                            </div>

                            <h3>{file.name}</h3>

                            <div className='progress'>
                                <div className="bar" style={{ width: `${progress}%` }} />

                                <p className="status-text">
                                    {progress < 100 ? 'Analyzing Floor Plan...' : 'Redirecting...'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
export default Upload;
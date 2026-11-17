"use client";

import { useState } from "react";
import AttachmentList from "./AttachmentList";
import FileUpload from "./FileUpload";

interface AttachmentSectionProps {
  applicationId: string;
}

export default function AttachmentSection({
  applicationId,
}: AttachmentSectionProps) {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div>
      <FileUpload
        applicationId={applicationId}
        onUploadSuccess={() =>
          setRefreshKey((previous) => previous + 1)
        }
      />

      <AttachmentList
        applicationId={applicationId}
        refreshKey={refreshKey}
      />
    </div>
  );
}

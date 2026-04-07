interface PendingAnalysis {
  imageUri: string;
  imageBase64: string;
  mimeType: string;
}

let pending: PendingAnalysis | null = null;

export const setPendingAnalysis = (data: PendingAnalysis) => {
  pending = data;
};

export const getPendingAnalysis = () => pending;

export const clearPendingAnalysis = () => {
  pending = null;
};

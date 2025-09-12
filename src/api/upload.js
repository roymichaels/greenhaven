export async function UploadFile({ file }) {
  // Placeholder upload handler. Returns a local object URL for preview purposes.
  return { file_url: URL.createObjectURL(file) };
}

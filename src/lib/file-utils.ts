export const fileToDataUrl = (file: File) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error(`Unable to read ${file.name}`));
    reader.readAsDataURL(file);
  });

export const filesToDataUrls = async (files: FileList | File[]) => {
  const array = Array.from(files);
  return Promise.all(array.map((file) => fileToDataUrl(file)));
};

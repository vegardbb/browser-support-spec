export const writeFile = (file: string, data: string, callback: () => void): void => {
  void file;
  void data;
  setTimeout(callback, 500);
};
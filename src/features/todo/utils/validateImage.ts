const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ENGLISH_FILENAME_REGEX = /^[a-zA-Z0-9._-]+$/;

export function validateImage(file: File): string | null {
  if (file.size > MAX_FILE_SIZE) {
    return "파일 크기는 5MB 이하여야 합니다.";
  }
  if (!ENGLISH_FILENAME_REGEX.test(file.name)) {
    return "이미지 파일 이름은 영어로만 이루어져야 합니다.";
  }
  return null;
}

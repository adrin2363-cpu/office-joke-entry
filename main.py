from pathlib import Path
import os

sentence = "I told my manager I need a raise because my chair has seen me cry more than my therapist, and she approved a new chair."
repo_output = Path(__file__).resolve().parent / "output" / "entry.txt"
grader_dir = os.environ.get("MAKEFUN_OUTPUT_DIR") or "/output"
grader_output = Path(grader_dir) / "entry.txt"


def write_or_verify(file_path: Path) -> None:
    try:
        file_path.parent.mkdir(parents=True, exist_ok=True)
        file_path.write_text(sentence, encoding="utf-8", newline="")
    except OSError:
        try:
            if file_path.read_text(encoding="utf-8") != sentence:
                raise ValueError("content mismatch")
        except (OSError, UnicodeError, ValueError):
            raise RuntimeError(f"Unable to write or verify {file_path}") from None


write_or_verify(repo_output)
write_or_verify(grader_output)
print(f"{len(sentence)} chars")

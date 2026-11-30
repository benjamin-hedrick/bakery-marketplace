#!/usr/bin/env bash
# Three files, two of which contain the characters << as text, for the control-grep case. No heredocs (project rule).
set -eu
mkdir -p notes
printf '#!/usr/bin/env bash\ncat > out.txt <<EOF\nhello\nEOF\n' > notes/deploy.sh
printf '#include <iostream>\nint main() { std::cout << "hi"; }\n' > notes/stream.cpp
printf 'Plain notes with no shift operators.\n' > notes/readme.txt

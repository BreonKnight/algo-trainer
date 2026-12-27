import type { MonsterHunterAnswer } from "./types";

export const stringsAnswers: Record<string, MonsterHunterAnswer> = {
  "String Operations": {
    aliases: { string_operations: "quest_log_edits" },
    implementation: `# Everyday string tools for a hunter's quest log
def quest_log_edits():
    # Concatenation
    verb = "Hunt"
    target = "Rathalos"
    combined = verb + " " + target  # "Hunt Rathalos"

    # Substring (slicing)
    log = "Hunt Rathalos"
    action = log[0:4]  # "Hunt"

    # Character access
    first = log[0]  # "H"

    # String length
    length = len(log)  # 13

    # String comparison
    is_equal = verb == target  # False

    # String search
    index = log.find("Rathalos")  # 5

    # String replace
    replaced = log.replace("Rathalos", "Rathian")  # "Hunt Rathian"

    # String split
    parts = log.split(" ")  # ["Hunt", "Rathalos"]

    # String join
    joined = "-".join(parts)  # "Hunt-Rathalos"

    # String strip (trim)
    trimmed = "  Hunt  ".strip()  # "Hunt"

    # String case conversion
    upper = log.upper()  # "HUNT RATHALOS"
    lower = log.lower()  # "hunt rathalos"
`,
    example: `verb = "Hunt"
target = "Rathalos"
log = "Hunt Rathalos"
str(verb + " " + target) -> "Hunt Rathalos"
str(log[0:4]) -> "Hunt"  (slice end is exclusive)
str(log[-1]) -> "s"
len(log) -> 13
bool(verb == target) -> False
log.find("Rathalos") -> 5
log.find("Kirin") -> -1
log.replace("Rathalos", "Rathian") -> "Hunt Rathian"
parts = log.split(" ")
list(parts) -> ["Hunt", "Rathalos"]
sep = " "
sep.join(parts) -> "Hunt Rathalos"
padded = "  Hunt  "
padded.strip() -> "Hunt"
log.upper() -> "HUNT RATHALOS"
log.lower() -> "hunt rathalos"
str(log) -> "Hunt Rathalos"
  log is unchanged: every operation above returned a new string.
quest_log_edits() -> None
  The page's function runs the same tools on the quest log and returns nothing.
`,
  },
  "Z Algorithm": {
    aliases: { calculate_z_array: "track_z_array", z_algorithm: "match_track_pattern" },
    implementation: `def track_z_array(s):
    """z[i] is how far the prints starting at i match the start of the sequence."""
    n = len(s)
    z = [0] * n

    # [left, right] is the stretch of prints known to match the start
    left = right = 0

    for i in range(1, n):
        if i > right:
            # Outside the known stretch, compare print by print
            left = right = i
            while right < n and s[right] == s[right-left]:
                right += 1
            z[i] = right - left
            right -= 1
        else:
            # Inside the known stretch
            k = i - left

            # The mirrored value ends before the stretch does
            if z[k] < right - i + 1:
                z[i] = z[k]
            else:
                # Follow the prints past the stretch
                left = i
                while right < n and s[right] == s[right-left]:
                    right += 1
                z[i] = right - left
                right -= 1

    return z

def match_track_pattern(text, pattern):
    """Every trail position where the footprint pattern appears."""
    if not pattern:
        return list(range(len(text) + 1))
    # None is the separator: it can never equal a print, so no Z value
    # runs past the pattern, even when the trail contains "$"
    joined = list(pattern) + [None] + list(text)
    n = len(joined)

    z = track_z_array(joined)

    sightings = []
    pattern_length = len(pattern)

    for i in range(pattern_length + 1, n):
        if z[i] == pattern_length:
            sightings.append(i - pattern_length - 1)

    return sightings
`,
    example: `match_track_pattern("ababa", "aba") -> [0, 2]

  joined = "aba" + separator + "ababa", drawn here with "$" for the separator
  z[i] = length of the longest match between joined[i:] and the start of joined

  index:  0  1  2  3  4  5  6  7  8
  print:  a  b  a  $  a  b  a  b  a
  z:      0  0  1  0  3  0  3  0  1

  z[4] = 3 and z[6] = 3 equal len("aba"), so the pattern starts at joined index 4 and 6.
  On the trail that is 4 - 3 - 1 = 0 and 6 - 3 - 1 = 2, overlapping sightings included.
  The code uses None as the separator: it equals no print, so no z value
  can run past the pattern, even when the trail itself contains "$".

track_z_array("aba$ababa") -> [0, 0, 1, 0, 3, 0, 3, 0, 1]
match_track_pattern("aaaa", "aa") -> [0, 1, 2]  (overlapping sightings are all reported)
match_track_pattern("a$a", "a") -> [0, 2]
match_track_pattern("abc", "") -> [0, 1, 2, 3]  (an empty pattern matches at every position)
`,
  },
  "Manacher's Algorithm": {
    aliases: { manacher: "scan_mirrored_tracks", find_palindromes: "find_mirrored_stretches" },
    implementation: `def scan_mirrored_tracks(s):
    """Radius of the longest mirrored stretch centered at every mark and gap."""
    # Put a # between and around the marks so every stretch has a center
    t = '#' + '#'.join(s) + '#'
    n = len(t)
    p = [0] * n  # mirrored radii

    center = right = 0

    for i in range(n):
        if i < right:
            # Copy the radius from the mirror position inside the rightmost stretch
            mirror = 2 * center - i
            p[i] = min(right - i, p[mirror])

        # Grow outward from mark i
        ahead = i + (p[i] + 1)
        behind = i - (p[i] + 1)
        while ahead < n and behind >= 0 and t[ahead] == t[behind]:
            p[i] += 1
            ahead += 1
            behind -= 1

        # Track the stretch that reaches furthest right
        if i + p[i] > right:
            center = i
            right = i + p[i]

    return p

def find_mirrored_stretches(s):
    """Longest mirrored stretch at each center, without duplicates."""
    p = scan_mirrored_tracks(s)
    stretches = []
    seen = set()

    for i in range(len(p)):
        # A radius p[i] in the padded trail is a stretch of length p[i]
        # starting at (i - p[i]) // 2 in the real trail. Even i is a gap
        # between two marks, so those centers give the even length stretches.
        if p[i] > 0:
            start = (i - p[i]) // 2
            stretch = s[start:start + p[i]]
            if stretch not in seen:
                seen.add(stretch)
                stretches.append(stretch)

    return stretches`,
    example: `scan_mirrored_tracks("abba") -> [0, 1, 0, 1, 4, 1, 0, 1, 0]

  padded trail = "#a#b#b#a#"
  index:  0  1  2  3  4  5  6  7  8
  t:      #  a  #  b  #  b  #  a  #
  p:      0  1  0  1  4  1  0  1  0

  p[4] = 4: the gap between the two b tracks is the center of "abba".
  At i = 5, i < right = 8, so p[5] starts at min(8 - 5, p[3]) = 1
  and the next comparison (t[7] against t[3]) stops it.

find_mirrored_stretches("abba") -> ["a", "b", "abba"]
  "abba" maps back to start (4 - 4) // 2 = 0 and length 4, an even length stretch.

find_mirrored_stretches("ababa") -> ["a", "aba", "ababa"]
  Only the longest stretch at each center is kept, so "b" and "bab"
  (centered at t[3] and t[7], whose longest is "aba") are not listed.
`,
  },
  "Knuth-Morris-Pratt": {
    aliases: { compute_lps: "study_track_pattern", kmp_search: "read_tracks" },
    implementation: `def study_track_pattern(pattern):
    """For each prefix of the print sequence, the longest proper prefix that is also a suffix."""
    lps = [0] * len(pattern)
    length = 0  # length of the previous longest prefix suffix
    i = 1

    while i < len(pattern):
        if pattern[i] == pattern[length]:
            length += 1
            lps[i] = length
            i += 1
        else:
            if length != 0:
                length = lps[length - 1]
            else:
                lps[i] = 0
                i += 1

    return lps

def read_tracks(text, pattern):
    """Index of the first place the print sequence appears in the tracks, or -1."""
    # An empty sequence matches at index 0, as str.find does
    if not pattern:
        return 0
    if not text:
        return -1

    lps = study_track_pattern(pattern)
    i = 0  # position in the tracks
    j = 0  # position in the print sequence

    while i < len(text):
        if pattern[j] == text[i]:
            i += 1
            j += 1

            if j == len(pattern):
                return i - j  # sequence found
        else:
            # fall back through lps; the scout never steps back in the tracks
            if j != 0:
                j = lps[j - 1]
            else:
                i += 1

    return -1  # sequence not found

tracks = "ABABDABACDABABCABAB"
prints = "ABABCABAB"
spot = read_tracks(tracks, prints)
if spot != -1:
    print(f"Prints found at track {spot}")
else:
    print("Prints not found")
`,
    example: `study_track_pattern("ABABC") -> [0, 0, 1, 2, 0]
  prints: A B A B C
  lps:    0 0 1 2 0
  lps[3] = 2: "AB" is both a prefix and a suffix of "ABAB"

read_tracks("ABABABC", "ABABC") -> 2
  i = 0..3 match "ABAB"; i = 4: track A vs print C mismatch, j = lps[3] = 2
  i = 4: the same track A is compared with print position 2, and it matches
  i = 5, 6 match B and C, j reaches 5, return 7 - 5 = 2
  The track index i never moves backwards, so the search is O(n + m).

study_track_pattern("ABABCABAB") -> [0, 0, 1, 2, 0, 1, 2, 3, 4]
read_tracks("ABABDABACDABABCABAB", "ABABCABAB") -> 10
read_tracks("AAAA", "B") -> -1
read_tracks("", "A") -> -1
`,
  },
  "Rabin-Karp": {
    aliases: { rabin_karp: "scent_search" },
    implementation: `def scent_search(text, pattern):
    """Index of the first stretch of trail matching the scent pattern, or -1."""
    d = 256  # Number of characters in the scent alphabet
    q = 101  # A prime number

    M = len(pattern)
    N = len(text)
    scent_sig = 0  # Signature of the scent pattern
    window_sig = 0  # Signature of the current stretch of trail
    h = 1

    if M > N:
        return -1

    # h = d^(M-1) % q, the weight of the leftmost character
    for i in range(M-1):
        h = (h * d) % q

    # Signatures of the pattern and the first stretch of trail
    for i in range(M):
        scent_sig = (d * scent_sig + ord(pattern[i])) % q
        window_sig = (d * window_sig + ord(text[i])) % q

    # Slide the window along the trail one step at a time
    for i in range(N - M + 1):
        if scent_sig == window_sig:
            # Signatures agree, so compare the tracks one by one
            for j in range(M):
                if text[i + j] != pattern[j]:
                    break
            else:
                return i  # Scent found

        # Roll the signature: drop the left character, add the next one
        if i < N - M:
            window_sig = (d * (window_sig - ord(text[i]) * h) + ord(text[i + M])) % q
            # Keep the signature non negative
            if window_sig < 0:
                window_sig = window_sig + q

    return -1  # Scent not on this trail

# Example: look for the scent THA along the trail RATHALOS
spot = scent_search("RATHALOS", "THA")
if spot != -1:
    print(f"Scent found at index {spot}")
else:
    print("Scent not found")
`,
    example: `scent_search("RATHALOS", "THA") -> 2
  d = 256 (alphabet size), q = 101 (prime modulus)

  sig(s) = (s[0] * d^2 + s[1] * d + s[2]) mod q, computed left to right
  sig("THA") = 33

  window 0 "RAT": signature 3, no match
  roll: drop R, shift, add H
  window 1 "ATH": signature 26, no match
  roll: drop A, shift, add A
  window 2 "THA": signature 33 == 33, compare the letters: equal, return 2

  Each roll is O(1):
  sig = (d * (sig - code(left letter) * d^2) + code(new letter)) mod q
  Equal signatures are only a hint, which is why the letters are compared.

scent_search("HUNT RATHALOS RATHIAN", "RATH") -> 5  (it returns the first match)
scent_search("RATHALOS", "KIRIN") -> -1
scent_search("AB", "ABC") -> -1  (pattern longer than the trail)
`,
  },
  "Suffix Array": {
    aliases: { build_suffix_array: "sort_track_log", build_lcp_array: "track_log_lcp" },
    implementation: `def sort_track_log(s):
    """Sort every suffix of the scout's track log by prefix doubling."""
    n = len(s)
    # Start with every suffix in log order
    sa = list(range(n))
    # First ranks come from the single characters
    rank = [ord(s[i]) for i in range(n)]

    k = 1
    while k < n:
        # Sort suffixes by their first 2k characters
        sa.sort(key=lambda x: (rank[x], rank[x + k]) if x + k < n else (rank[x],))

        # Rerank: equal pairs keep equal ranks
        new_rank = [0] * n
        new_rank[sa[0]] = 0
        for i in range(1, n):
            curr = (rank[sa[i]], rank[sa[i] + k]) if sa[i] + k < n else (rank[sa[i]],)
            prev = (rank[sa[i-1]], rank[sa[i-1] + k]) if sa[i-1] + k < n else (rank[sa[i-1]],)
            new_rank[sa[i]] = new_rank[sa[i-1]] + (1 if curr > prev else 0)
        rank = new_rank

        # Every suffix has its own rank, so the log is sorted
        if rank[sa[n-1]] == n-1:
            break
        k *= 2

    return sa

def track_log_lcp(s, sa):
    """Kasai's method: shared prefix length of each suffix and the next one in sorted order."""
    n = len(s)
    lcp = [0] * n
    rank = [0] * n

    for i in range(n):
        rank[sa[i]] = i

    k = 0
    for i in range(n):
        if rank[i] == n-1:
            k = 0
            continue
        j = sa[rank[i] + 1]
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1
        lcp[rank[i]] = k
        if k > 0:
            k -= 1

    return lcp
`,
    example: `sort_track_log("banana") -> [5, 3, 1, 0, 4, 2]

  The scout's log reads b a n a n a; the first ranks are the character codes

  k = 1: sort by (rank[i], rank[i + 1]), the first two characters
    sa   = [5, 1, 3, 0, 2, 4]
    rank = [2, 1, 3, 1, 3, 0]     ("ana" and "anana" still tie, as do "nana" and "na")
  k = 2: sort by (rank[i], rank[i + 2]), the first four characters
    sa   = [5, 3, 1, 0, 4, 2]
    rank = [3, 2, 5, 1, 4, 0]     all different, so stop

  sa[r]  suffix
    5    a
    3    ana
    1    anana
    0    banana
    4    na
    2    nana

sa = sort_track_log("banana")
track_log_lcp("banana", sa) -> [1, 3, 0, 0, 2, 0]
  lcp[1] = 3: "ana" and "anana" share "ana"; the last entry has no next suffix, so it is 0
`,
  },
  "String Hashing": {
    aliases: { StringHash: "InscriptionHash" },
    implementation: `class InscriptionHash:
    """Prefix hashes of a scroll inscription, so any passage hashes in O(1)."""
    def __init__(self, s):
        self.s = s
        self.n = len(s)
        self.base = 911382629  # large prime
        self.mod = 10**18 + 3  # large prime
        self.power = [1] * (self.n + 1)
        self.hash = [0] * (self.n + 1)

        # powers of the base
        for i in range(1, self.n + 1):
            self.power[i] = (self.power[i-1] * self.base) % self.mod

        # hash of every opening passage s[:i]
        for i in range(self.n):
            self.hash[i+1] = (self.hash[i] * self.base + ord(self.s[i])) % self.mod

    def get_hash(self, l, r):
        # hash of the passage s[l:r]
        return (self.hash[r] - self.hash[l] * self.power[r-l]) % self.mod

    def compare(self, other_hash, l1, r1, l2, r2):
        # compare a passage of this scroll with a passage of another by their hashes
        passage1 = self.get_hash(l1, r1)
        passage2 = other_hash.get_hash(l2, r2)
        return passage1 == passage2
`,
    example: `h = InscriptionHash("abc")
list(h.hash) -> [0, 97, 88404115111, 569974844281806678]
  hash[1] = code("a") = 97
  hash[2] = 97 * base + code("b") = 88404115111
h.get_hash(1, 3) -> 89315497741
  This is the hash of the passage "bc": 98 * base + 99, computed from two prefixes
  as hash[3] - hash[1] * power[2], reduced mod 10^18 + 3.

scroll = InscriptionHash("RATHIAN")
other = InscriptionHash("RATHALOS")
scroll.compare(other, 0, 3, 0, 3) -> True
  Both scrolls open with "RAT", so the passage hashes are equal.
scroll.compare(other, 0, 5, 0, 5) -> False  ("RATHI" vs "RATHA")

s = InscriptionHash("abcabc")
s.compare(s, 0, 3, 3, 6) -> True  (both are "abc", compared in O(1))

text = InscriptionHash("abababab")
pattern = InscriptionHash("aba")
starts = [i for i in range(8 - 3 + 1) if text.compare(pattern, i, i + 3, 0, 3)]
list(starts) -> [0, 2, 4]
  Every start of "aba" in "abababab", one O(1) hash check per position.
`,
  },
  "Palindrome Partitioning": {
    aliases: { palindrome_partitioning: "symmetric_rope_cuts" },
    implementation: `def symmetric_rope_cuts(s):
    """Fewest cuts so every rope section reads the same from both ends."""
    n = len(s)
    if n == 0:
        return 0
    # mirrored[i][j] says whether knots s[i...j] read the same both ways
    mirrored = [[False] * n for _ in range(n)]

    # A single knot is always symmetric
    for i in range(n):
        mirrored[i][i] = True

    # Two neighboring knots are symmetric when they match
    for i in range(n-1):
        if s[i] == s[i+1]:
            mirrored[i][i+1] = True

    # Longer stretches: matching ends around a symmetric middle
    for length in range(3, n+1):
        for i in range(n-length+1):
            j = i + length - 1
            if s[i] == s[j] and mirrored[i+1][j-1]:
                mirrored[i][j] = True

    # cuts[i] is the fewest cuts for the rope up to knot i
    cuts = [0] * n
    for i in range(n):
        if mirrored[0][i]:
            cuts[i] = 0
        else:
            cuts[i] = i
            for j in range(i):
                if mirrored[j+1][i]:
                    cuts[i] = min(cuts[i], cuts[j] + 1)

    return cuts[n-1]

# Example: a rope with knots "aab"
# print(symmetric_rope_cuts("aab"))  # 1
`,
    example: `symmetric_rope_cuts("aab") -> 1
  Symmetric stretches longer than one knot: "aa" (knots 0..1)
  cuts = [0, 0, 1]
    i=0: "a" is symmetric, 0 cuts
    i=1: "aa" is symmetric, 0 cuts
    i=2: "aab" is not; the last section "b" gives cuts[1] + 1 = 1
  One cut: "aa" | "b"

symmetric_rope_cuts("aba") -> 0
  The whole rope already reads the same from both ends.

symmetric_rope_cuts("abc") -> 2
  No symmetric stretch longer than one knot, so cut between every knot.

symmetric_rope_cuts("abccbd") -> 2
  Symmetric stretches found: "cc" (knots 2..3) and "bccb" (knots 1..4)
  cuts = [0, 1, 2, 2, 1, 2], giving "a" | "bccb" | "d"
`,
  },
};

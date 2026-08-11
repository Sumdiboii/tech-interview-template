import sys


def solve():
    # Read a line from standard input
    line = sys.stdin.readline()
    if not line:
        return

    # Parse input (e.g., space-separated integers)
    parts = line.split()
    if not parts:
        return

    num1 = int(parts[0])
    num2 = int(parts[1])

    # --- Logic starts here ---
    result = num1 + num2

    # Print output
    sys.stdout.write(str(result) + "\n")


def main():
    # Handle multiple test cases if required
    input_data = sys.stdin.read().split()
    if not input_data:
        return

    # If the first line is the number of test cases:
    t = int(input_data[0])
    idx = 1

    for _ in range(t):
        if idx < len(input_data):
            num1 = int(input_data[idx])
            num2 = int(input_data[idx + 1])
            idx += 2

            # --- Logic per test case ---
            print(num1 + num2)


if __name__ == "__main__":
    main()
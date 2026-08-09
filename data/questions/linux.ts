import { QuestionBank } from "@/lib/types";

export const linux: QuestionBank = {
  beginner: [
    {
      id: "lin-b1",
      prompt: "Which command lists files in the current directory?",
      options: ["dir", "ls", "list", "show"],
      correctIndex: 1,
      explanation: "ls is the standard Unix/Linux command for listing directory contents.",
    },
    {
      id: "lin-b2",
      prompt: "Which command changes the current directory?",
      options: ["cd", "chdir", "go", "move"],
      correctIndex: 0,
      explanation: "cd (change directory) moves your shell's working directory.",
    },
    {
      id: "lin-b3",
      prompt: "What does the pwd command print?",
      options: ["The list of processes", "The current working directory", "Password settings", "Disk usage"],
      correctIndex: 1,
      explanation: "pwd stands for 'print working directory' and outputs your current location in the filesystem.",
    },
    {
      id: "lin-b4",
      prompt: "Which command copies a file?",
      options: ["mv", "cp", "cpy", "copy"],
      correctIndex: 1,
      explanation: "cp copies files or directories to a new location.",
    },
    {
      id: "lin-b5",
      prompt: "Which command displays the contents of a text file?",
      options: ["cat", "run", "open", "exec"],
      correctIndex: 0,
      explanation: "cat concatenates and prints file contents to standard output.",
    },
    {
      id: "lin-b6",
      prompt: "What symbol represents the home directory in the shell?",
      options: ["#", "$", "~", "&"],
      correctIndex: 2,
      explanation: "The tilde (~) is shorthand for the current user's home directory.",
    },
    {
      id: "lin-b7",
      prompt: "Which command removes a file?",
      options: ["del", "remove", "rm", "erase"],
      correctIndex: 2,
      explanation: "rm removes files (and, with -r, directories) from the filesystem.",
    },
    {
      id: "lin-b8",
      prompt: "What does 'sudo' let a user do?",
      options: [
        "Sort files alphabetically",
        "Run a command with superuser (root) privileges",
        "Search for a file by name",
        "Schedule a background job",
      ],
      correctIndex: 1,
      explanation: "sudo temporarily elevates a permitted user's privileges to execute a command as root.",
    },
    {
      id: "lin-b9",
      prompt: "Which command shows currently running processes?",
      options: ["ps", "proc", "run", "jobs"],
      correctIndex: 0,
      explanation: "ps displays information about active processes.",
    },
    {
      id: "lin-b10",
      prompt: "What does mkdir do?",
      options: ["Deletes a directory", "Creates a new directory", "Moves a directory", "Lists directories"],
      correctIndex: 1,
      explanation: "mkdir creates a new, empty directory at the specified path.",
    },
  ],
  intermediate: [
    {
      id: "lin-i1",
      prompt: "What does the command `chmod 754 file.sh` set?",
      options: [
        "Owner: read/write/execute, Group: read/execute, Others: read",
        "Owner: read only, Group: write only, Others: execute only",
        "Everyone gets full permissions",
        "It deletes the file's permissions",
      ],
      correctIndex: 0,
      explanation:
        "In octal notation 7=rwx, 5=r-x, 4=r--, so 754 means owner has full access, group can read/execute, and others can only read.",
    },
    {
      id: "lin-i2",
      prompt: "What is the purpose of a symbolic link (created with `ln -s`)?",
      options: [
        "It creates a full duplicate copy of a file",
        "It creates a pointer/reference to another file or directory by path",
        "It compresses a file",
        "It encrypts a file",
      ],
      correctIndex: 1,
      explanation:
        "A symlink is a special file that points to another path; it breaks if the target is moved or deleted, unlike a hard link.",
    },
    {
      id: "lin-i3",
      prompt: "What does the pipe operator `|` do?",
      options: [
        "Redirects output to a file",
        "Sends the output of one command as the input to another",
        "Runs two commands in parallel with no interaction",
        "Comments out a line",
      ],
      correctIndex: 1,
      explanation: "The pipe connects the stdout of the command on the left to the stdin of the command on the right.",
    },
    {
      id: "lin-i4",
      prompt: "What is the difference between `>` and `>>` in shell redirection?",
      options: [
        "`>` appends, `>>` overwrites",
        "`>` overwrites the file, `>>` appends to it",
        "They behave identically",
        "`>` is for input, `>>` is for output",
      ],
      correctIndex: 1,
      explanation: "`>` truncates and overwrites the target file, while `>>` appends output to the end of an existing file.",
    },
    {
      id: "lin-i5",
      prompt: "What does the `grep` command do?",
      options: [
        "Compresses files",
        "Searches text for lines matching a pattern",
        "Displays disk usage",
        "Changes file ownership",
      ],
      correctIndex: 1,
      explanation: "grep searches input (files or stdin) for lines matching a given pattern, often a regular expression.",
    },
    {
      id: "lin-i6",
      prompt: "What does `systemctl status nginx` show?",
      options: [
        "The version of nginx installed",
        "Whether the nginx service is running, along with recent log lines",
        "The nginx config file contents",
        "Network ports used by all services",
      ],
      correctIndex: 1,
      explanation: "systemctl status reports whether a systemd-managed service is active, its recent logs, and process info.",
    },
    {
      id: "lin-i7",
      prompt: "What does the `df -h` command display?",
      options: [
        "Directory file count",
        "Disk space usage in human-readable format",
        "A list of running daemons",
        "DNS configuration",
      ],
      correctIndex: 1,
      explanation: "df reports filesystem disk space usage, and -h formats sizes in human-readable units like GB/MB.",
    },
    {
      id: "lin-i8",
      prompt: "What is the purpose of environment variables like $PATH?",
      options: [
        "They store user passwords",
        "They tell the shell which directories to search for executable commands",
        "They define file permissions",
        "They configure network interfaces",
      ],
      correctIndex: 1,
      explanation: "$PATH is a colon-separated list of directories the shell searches, in order, when you type a command name.",
    },
    {
      id: "lin-i9",
      prompt: "What does `kill -9 <pid>` do?",
      options: [
        "Politely asks the process to shut down, allowing cleanup",
        "Forcefully terminates the process immediately, without letting it clean up",
        "Pauses the process",
        "Restarts the process",
      ],
      correctIndex: 1,
      explanation: "Signal 9 (SIGKILL) can't be caught or ignored — it forces immediate termination without giving the process a chance to clean up.",
    },
    {
      id: "lin-i10",
      prompt: "What is the purpose of a cron job?",
      options: [
        "To manage user permissions",
        "To schedule commands or scripts to run automatically at specified times",
        "To monitor network traffic",
        "To compress log files",
      ],
      correctIndex: 1,
      explanation: "cron reads crontab entries and executes the associated commands on a defined recurring schedule.",
    },
  ],
  advanced: [
    {
      id: "lin-a1",
      prompt: "What is the difference between a hard link and a symbolic link?",
      options: [
        "They are functionally identical",
        "A hard link shares the same inode as the original file; a symlink is a separate file pointing to a path",
        "A symlink shares the same inode; a hard link points to a path",
        "Hard links can span across different filesystems, but symlinks cannot",
      ],
      correctIndex: 1,
      explanation:
        "A hard link is another directory entry pointing to the same inode, so the data persists as long as any hard link exists. A symlink is a separate file storing a path, which breaks if the target is removed.",
    },
    {
      id: "lin-a2",
      prompt: "What does the sticky bit on a directory (like /tmp) do?",
      options: [
        "Prevents any files from being created in it",
        "Restricts file deletion within the directory to the file's owner, the directory's owner, or root",
        "Makes the directory read-only for everyone",
        "Automatically compresses files placed there",
      ],
      correctIndex: 1,
      explanation:
        "The sticky bit (mode 1000, shown as 't' in permissions) prevents users from deleting or renaming files they don't own, even if they have write access to the shared directory.",
    },
    {
      id: "lin-a3",
      prompt: "What is the role of an inode in a Linux filesystem?",
      options: [
        "It stores the filename directly",
        "It stores metadata about a file (permissions, size, timestamps, data block pointers) but not the filename",
        "It's a type of network socket",
        "It's a kernel scheduling unit",
      ],
      correctIndex: 1,
      explanation:
        "An inode holds a file's metadata and pointers to its data blocks; the filename itself lives in the directory entry, which maps names to inode numbers.",
    },
    {
      id: "lin-a4",
      prompt: "What is the primary difference between a process and a thread in Linux?",
      options: [
        "There is no difference in Linux",
        "Threads within the same process share the same address space, while separate processes have isolated memory",
        "Processes always run faster than threads",
        "Threads can only run on a single CPU core",
      ],
      correctIndex: 1,
      explanation:
        "Threads in the same process share memory, file descriptors, and other resources, enabling lighter-weight context switches than separate processes with isolated address spaces.",
    },
    {
      id: "lin-a5",
      prompt: "What does `strace` help you do?",
      options: [
        "Trace network packets",
        "Trace system calls and signals made by a process",
        "Trace file permission changes only",
        "Profile CPU cache usage",
      ],
      correctIndex: 1,
      explanation:
        "strace intercepts and logs the system calls a process makes to the kernel, making it invaluable for debugging what a program is actually doing.",
    },
    {
      id: "lin-a6",
      prompt: "What is the purpose of the OOM killer in the Linux kernel?",
      options: [
        "It terminates idle processes to save power",
        "It selects and kills a process to free memory when the system is critically low on it",
        "It kills processes that use too much CPU",
        "It's a security tool for killing suspicious processes",
      ],
      correctIndex: 1,
      explanation:
        "When available memory (including swap) is nearly exhausted, the kernel's Out-Of-Memory killer selects a process (based on a scoring heuristic) to kill to keep the system functioning.",
    },
    {
      id: "lin-a7",
      prompt: "What does a zombie process indicate?",
      options: [
        "A process that is consuming excessive CPU",
        "A process that has finished executing but whose exit status hasn't been read by its parent yet",
        "A process that has been forcefully killed",
        "A malicious process attempting privilege escalation",
      ],
      correctIndex: 1,
      explanation:
        "A zombie is a finished process still holding an entry in the process table because its parent hasn't called wait() to collect its exit status.",
    },
    {
      id: "lin-a8",
      prompt: "What is the purpose of namespaces in the Linux kernel (the technology behind containers)?",
      options: [
        "They manage DNS names for network interfaces",
        "They isolate and virtualize system resources (like PIDs, network, mounts) so processes see their own separate view",
        "They are a naming convention for variables in shell scripts",
        "They compress the kernel image",
      ],
      correctIndex: 1,
      explanation:
        "Namespaces partition kernel resources so a group of processes can have its own view of, for example, the process tree, network stack, or mount points — the core primitive containers are built on.",
    },
    {
      id: "lin-a9",
      prompt: "What does the `nice` value of a process control?",
      options: [
        "Its memory allocation limit",
        "Its scheduling priority relative to other processes",
        "Whether it can be killed",
        "Its network bandwidth allocation",
      ],
      correctIndex: 1,
      explanation:
        "The nice value (from -20 to 19) hints to the scheduler how much CPU priority a process should get; lower values mean higher priority.",
    },
    {
      id: "lin-a10",
      prompt: "What is copy-on-write (COW) in the context of the fork() system call?",
      options: [
        "The child process gets a full physical copy of the parent's memory immediately",
        "Parent and child initially share the same physical memory pages, which are only duplicated when either process writes to them",
        "It refers to copying files during a backup",
        "It's a filesystem journaling technique",
      ],
      correctIndex: 1,
      explanation:
        "fork() is made efficient via copy-on-write: parent and child share memory pages marked read-only until one of them writes, triggering an actual page copy at that point.",
    },
  ],
};

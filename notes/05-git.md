# 05 · Git & GitHub

**Git** is a version control system: it saves the history of a project so you can go back in time, work in parallel and collaborate.
**GitHub** is a platform that hosts Git repositories online.

## Setup (once)

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

## The three areas

```
working directory  --git add-->  staging area  --git commit-->  repository
```

## Daily commands

```bash
git init                     # start a repository in the current folder
git clone <url>              # copy a remote repository
git status                   # what changed?
git add index.html           # stage one file
git add .                    # stage everything
git commit -m "Add header"   # save a snapshot
git log --oneline            # history
git diff                     # see changes not staged yet
```

## Branches

```bash
git branch                   # list branches
git switch -c feature/menu   # create and move to a new branch
git switch main              # go back to main
git merge feature/menu       # bring the changes into main
git branch -d feature/menu   # delete the branch after merging
```

## Working with GitHub

```bash
git remote add origin https://github.com/user/repo.git
git push -u origin main      # send commits
git pull                     # get the latest changes
```

**Pull Request (PR):** a request to merge a branch, where people can review the code before it goes in.

## Undoing things

```bash
git restore file.html          # discard local changes in a file
git restore --staged file.html # unstage a file
git commit --amend             # fix the last commit message
git revert <hash>              # create a commit that undoes another
```

## Good commit messages

- Use the imperative: *"Add contact form"*, not *"added form"*
- One subject per commit
- Short title (≈50 characters), details in the body if needed

## .gitignore

A file listing what Git should **not** track:

```
node_modules/
.DS_Store
.env
```

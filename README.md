我在這次作業中使用 git revert 回復某個 commit，原因是想練習如何撤銷已經提交的修改，同時保留 Git 的版本歷史紀錄。

這次我先新增一段暫時性的 HTML 註解，並建立 Commit，接著使用 git revert 撤銷該次修改。Git 會自動建立一筆新的反向 Commit，讓檔案回復到修改前的狀態，而不會刪除原本的 Commit 紀錄。

這次操作沒有使用 git reset，符合本次作業的版本控制練習要求。

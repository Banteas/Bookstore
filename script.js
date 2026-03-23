function isLiked(is_liked) {
  if (is_liked) {
    return "./icons/liked.png";
  } else {
    return "./icons/unliked.png";
  }
}

function toggleLikeBtn(index) {
  const book = books[index];

  book.liked = !book.liked;

  if (book.liked) {
    book.likes++;
  } else {
    book.likes--;
  }

  render();
}

function addComment(index) {
  const book = books[index];

  const comments = book.comments;

  let newComment = document.getElementById(`comment_input_${index}`).value;

  let commentObj = { name: "Banteas", comment: newComment };

  comments.push(commentObj);

  render();
}

function render() {
  const container = document.getElementById("test");
  container.innerHTML = ""; // CRITICAL: Clear the container first

  for (let i = 0; i < books.length; i++) {
    const book = books[i];

    let commentsHtml = "";

    for (let j = 0; j < book.comments.length; j++) {
      const element = book.comments[j];
      commentsHtml += getCommentsTemplate(element);
    }

    container.innerHTML += getBooksTemplate(i, book, commentsHtml);
  }
}

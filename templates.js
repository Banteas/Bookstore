function getCommentsTemplate(element) {
  return `
    <div class="comments-container">
       <div class="width-150"> ${element.name}</div>
        <div>:  ${element.comment} </div>
    </div>`;
}

function getBooksTemplate(i, book, commentsHtml) {
  return `<div class="book-card">
          <h2 class="padding-24">${book.name}</h2>
          <hr />
          <div class="book-img-container padding-24">
            <img class="book-img" src="./img/book.png" alt="book" />
            <hr />
          </div>
          <div class="infos padding-24">
            <div class="price-like-container">
              <h2 class="red-font">${book.price} €</h2>
              <div>
                ${book.likes}
                <button onclick="toggleLikeBtn(${i})" class="like-btn">
                  <img class="like-btn" src="${isLiked(book.liked)}" alt="like" />
                </button>
              </div>
            </div>
            <div class="infos-container">
              <div class="width-150">
                <div>Author</div>
                <div>Erscheinungsjahr</div>
                <div>Genre</div>
              </div>
              <div>
                <div>: ${book.author}</div>
                <div>: ${book.publishedYear}</div>
                <div>: ${book.genre}</div>
              </div>
            </div>
          </div>
          <hr />


          <div class="infos padding-24">
            <h2>Kommentare</h2>
            <div class="details-container">
             
                ${commentsHtml}

            </div>
            <div class="comment-text-button">
              <input
                id="comment_input_${i}"
                type="text"
                placeholder="Schreibe dein Kommentar ..."
              />
              <button onclick="addComment(${i})" class="send-btn">
                <img
                  src="./icons/Send-Email--Streamline-Core.png"
                  alt="send button"
                />
              </button>
            </div>
          </div>
        </div>`;
}

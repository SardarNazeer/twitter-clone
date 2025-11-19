// Simple localStorage-backed tweet feed
const text = document.createElement('div'); text.className='tweet-text'; text.textContent = t.text;


const actions = document.createElement('div'); actions.className='tweet-actions';


const likeBtn = document.createElement('button'); likeBtn.textContent = `❤ ${t.likes}`;
likeBtn.onclick = () => { toggleLike(t.id); };


const delBtn = document.createElement('button'); delBtn.textContent = 'Delete';
delBtn.onclick = () => { deleteTweet(t.id); };


actions.appendChild(likeBtn);
actions.appendChild(delBtn);


body.appendChild(meta); body.appendChild(text); body.appendChild(actions);


el.appendChild(avatar); el.appendChild(body);


tweetsDiv.appendChild(el);
})
}


function addTweet(text){
if(!text.trim()) return;
const arr = loadTweets();
const newTweet = {
id: uid(),
user: 'You',
text: text.trim(),
time: Date.now(),
likes: 0
};
arr.push(newTweet);
saveTweets(arr);
renderTweets(searchInput.value);
}


function toggleLike(id){
const arr = loadTweets();
const idx = arr.findIndex(t=>t.id===id);
if(idx===-1) return;
arr[idx].likes = (arr[idx].likes||0) + 1;
saveTweets(arr);
renderTweets(searchInput.value);
}


function deleteTweet(id){
let arr = loadTweets();
arr = arr.filter(t=>t.id!==id);
saveTweets(arr);
renderTweets(searchInput.value);
}


tweetForm.addEventListener('submit', e => {
e.preventDefault();
addTweet(tweetText.value);
tweetText.value=''; charCount.textContent = tweetText.maxLength;
});


tweetText.addEventListener('input', e=>{
charCount.textContent = tweetText.maxLength - tweetText.value.length;
});


searchInput.addEventListener('input', ()=>{
renderTweets(searchInput.value);
});


// initial render
renderTweets();
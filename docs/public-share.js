const shareButton = document.querySelector('#share-page');
const shareDialog = document.querySelector('#share-dialog');
const shareAddress = document.querySelector('#share-address');
const shareStatus = document.querySelector('#share-status');
const canonicalPage = document.querySelector('meta[property="og:url"]').content;
const shareURL = canonicalPage + location.hash;
shareAddress.value = shareURL;
function announce(message) {
    shareStatus.textContent = message;
    window.setTimeout(() => { shareStatus.textContent = ''; }, 4000);
}
async function copyAddress() {
    try {
        await navigator.clipboard.writeText(shareURL);
        announce('链接已复制，可以发给朋友了');
        return true;
    } catch {
        return false;
    }
}
shareButton.addEventListener('click', async () => {
    if (navigator.share) {
        try {
            await navigator.share({ title: document.title, text: '风云魔力朋友攻略', url: shareURL });
            return;
        } catch (error) {
            if (error.name === 'AbortError') return;
        }
    }
    if (!(await copyAddress())) shareDialog.showModal();
});
document.querySelector('#show-share-qr').addEventListener('click', () => shareDialog.showModal());
document.querySelector('#share-copy').addEventListener('click', async () => {
    if (await copyAddress()) shareDialog.close();
    else {
        shareAddress.focus();
        shareAddress.select();
        document.querySelector('#share-help').textContent = '请长按或选中上方地址复制，再发给朋友。';
    }
});
document.querySelector('#share-close').addEventListener('click', () => shareDialog.close());
shareDialog.addEventListener('click', event => {
    if (event.target === shareDialog) shareDialog.close();
});

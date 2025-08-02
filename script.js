
function downloadResume() {
  const link = document.createElement('a');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

document.getElementById('uploadResume').addEventListener('change', function () {
  const file = this.files[0];
  if (file && file.type === 'application/pdf') {
    alert('✅ Resume uploaded: ' + file.name);
  } else {
    alert('❌ Please upload a valid PDF resume.');
  }
});

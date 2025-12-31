export const downloadFile = (url: string, filename: string) => {
  // Create a temporary anchor element
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.target = '_blank'
  
  // Append to body, click, and remove
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export const downloadBrochure = () => {
  // Path to your PDF in public folder
  const pdfUrl = '/assets/kk-socials-brochure.pdf'
  const filename = 'KK-Socials-Premium-Brochure.pdf'
  
  downloadFile(pdfUrl, filename)
  console.log('Brochure downloaded:', filename)
  
  // Optional: Show success toast
  // alert('Brochure downloaded successfully!')
}
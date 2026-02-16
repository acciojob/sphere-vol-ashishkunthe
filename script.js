function volume_sphere(e) {
    //Write your code here
	e.preventDefault()
	const radius=document.getElementById("radius").value
	const volume=1.3333*3.142*radius**3
	const volumeEl=document.getElementById("volume")
	volumeEl.value=volume.toFixed(4)
} 

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;

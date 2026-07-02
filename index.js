 // index.js
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('victimForm');
    const resultDiv = document.createElement('div');
    const allVictimsDiv = document.createElement('div');
    
    form.after(resultDiv);
    resultDiv.after(allVictimsDiv);
    
    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            age: parseInt(document.getElementById('age').value),
            birthday: document.getElementById('bday').value,
            food: document.getElementById('food').value
        };
        
        // Check for explosion conditions
        if (formData.name.toLowerCase() === 'ryan' || formData.name.toLowerCase() === 'oleg') {
            resultDiv.innerHTML = '💥 EXPLOSION COUNTDOWN: 3... 2... 1... BOOM! 💥';
            resultDiv.style.color = 'red';
            return;
        }
        
        if (formData.food.toLowerCase() === 'yogurt') {
            resultDiv.innerHTML = '💥 EXPLOSION COUNTDOWN: 3... 2... 1... BOOM! 💥';
            resultDiv.style.color = 'red';
            return;
        }
        
        try {
            const response = await fetch('http://localhost:3000/victims', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            if (response.ok) {
                const data = await response.json();
                resultDiv.innerHTML = `✅ Victim saved! ID: ${data._id}`;
                resultDiv.style.color = 'green';
                form.reset();
                loadAllVictims();
            } else {
                resultDiv.innerHTML = '❌ Error saving victim';
                resultDiv.style.color = 'red';
            }
        } catch (error) {
            resultDiv.innerHTML = '❌ Connection error: Make sure your server is running!';
            resultDiv.style.color = 'red';
        }
    });
    
    async function loadAllVictims() {
        try {
            const response = await fetch('http://localhost:3000/victims');
            const victims = await response.json();
            
            let html = '<h3>📋 All Victims:</h3>';
            if (victims.length === 0) {
                html += '<p>No victims yet. Start collecting!</p>';
            } else {
                html += '<ul>';
                victims.forEach(victim => {
                    const formattedDate = victim.birthday ? new Date(victim.birthday).toLocaleDateString() : 'N/A';
                    html += `
                        <li>
                            <strong>${victim.name}</strong>, 
                            Age: ${victim.age}, 
                            Food: ${victim.food}, 
                            Born: ${formattedDate}
                            <button onclick="deleteVictim('${victim._id}')" style="margin-left:10px;">🗑️</button>
                        </li>
                    `;
                });
                html += '</ul>';
            }
            allVictimsDiv.innerHTML = html;
        } catch (error) {
            allVictimsDiv.innerHTML = '❌ Could not load victims';
        }
    }
    
    window.deleteVictim = async function(id) {
        if (!confirm('Delete this victim?')) return;
        
        try {
            const response = await fetch(`http://localhost:3000/victims/${id}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                loadAllVictims();
            }
        } catch (error) {
            alert('Error deleting victim');
        }
    };
    
    loadAllVictims();
});
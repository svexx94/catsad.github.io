document.addEventListener('DOMContentLoaded', function() {
    const kitten = document.getElementById('kitten');
    const message = document.querySelector('.message');
    

    const catStates = [
        {
            image: 'img2.jpg', 
            message: 'Не грусти, киса!'
        },
        {
            image: 'img3.jpg',
            message: 'Ты у меня самая лучшая!'
        },
        {
            image: 'img4.jpg', 
            message: 'Я тебя очень люблю!'
        },
        {
            image: 'img5.jpg', 
            message: 'Кристинка, тебе нельзя грустить'
        },
        {
            image: 'img6.jpg', 
            message: 'Потому что ты самая лучшая'
        },

        {
            image: 'img7.jpg', 
            message: 'Ты делаешь мой мир лучше!'
        }
    ];
    
    let currentState = 0;
    
    kitten.addEventListener('click', function() {
    
        currentState = (currentState + 1) % catStates.length;
        

        kitten.style.opacity = '0';
        message.style.opacity = '0';
        
        setTimeout(() => {
            kitten.src = catStates[currentState].image;
            message.textContent = catStates[currentState].message;
            
            kitten.style.opacity = '1';
            message.style.opacity = '1';
        }, 300);
        
        kitten.style.transform = 'scale(1.2)';
        setTimeout(() => {
            kitten.style.transform = 'scale(1)';
        }, 200);
    });
});
import React from 'react'

const Home = () =>{

     return(
        <>
        <header className='header-class'>
           <h1> BIT.G COURRIER SERVICES</h1>
        </header>

        <section className='banner'>
            <img src='goods.jpg'/>
               <div className='welcome'>
                   <h2>Welcome to <br></br><span>BIT.G COURRIER </span>services</h2>
                </div>
        </section>
        <nav className='main-nav'>
            <ul>
                <li><a href='home.jsx' className='homepage'>Home</a></li>
                <li><a href="track.html">Track your package</a></li>
                <li><a href='about.jsx'>About</a></li>
                <li><a href='contact.jsx'>Contact us</a></li>
            </ul>

        </nav>
          <main>
                <h1 className='slogan'>Your package, our pririority with speed, we deliver ...  </h1>
                        <article>
                            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Eius similique natus voluptatum vitae, tenetur assumenda? Eum, repellat. Est, dignissimos, magnam optio pariatur repellat aperiam nesciunt nulla nam, ab a quae.</p>
                            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Placeat adipisci in ducimus quia perspiciatis assumenda enim totam esse molestiae, itaque distinctio amet sapiente consequuntur sit voluptate alias pariatur! Molestiae, libero!</p>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptas facilis eum odit qui aspernatur impedit similique recusandae sit neque sed facere tempore rem, non at eligendi fugiat saepe nam.</p>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam itaque odio ad deserunt nam porro vel quaerat sequi necessitatibus voluptate repellat laborum, architecto ipsa est nemo consequuntur beatae inventore eum.</p>
                            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At, accusantium quidem quas nemo error libero similique voluptatum, assumenda soluta incidunt possimus obcaecati fuga blanditiis, eos qui commodi aspernatur quasi minima.</p>
                        </article>
              <ul className='images'>
                <li>  
                  <img src='goods.jpg'/>
                  <img src='Peppers.jpg'/>
                </li>
               </ul>   


             </main>  

             <section className='trackingnumber'>
               <button> Generate a tracking number</button> <input type='text'></input>
             </section>
             <footer>
                <p className='copyright'>copyright25bitg</p>
             </footer>
</>
     );
    }

     export default Home
// Team member data and modal functionality

// Team member biographical data
const teamData = {
    'leigh-hackett': {
        name: 'Leigh Hackett',
        role: 'Chairman & CCO',
        linkedin: 'https://linkedin.com/in/leigh-hackett',
        bio: `You might meet Leigh on one of his jogs around his Zurich home. Chances are, it's on one of these runs that he'll have his next breakthrough idea before rushing home to bring it to life. There is, he says, nothing more exciting than a blank piece of paper and a pencil. A chemical engineer with over 30 years of experience in the energy sector (in oil and gas, hydrocarbon processing and thermal power generation industries), Leigh fully understands the complexity of the decarbonisation challenge.

Nowhere is that challenge more pronounced than in clean energy – but great challenges present great opportunities. The Syntec Fuel team, with a little help from Leigh's son Tom (a materials scientist himself), set about brainstorming methods to revolutionize hydrogen storage and transport. Now, with a proven, practical solution in place, Leigh and the team are determined to take silicon-based hydrogen technology to the next level.

"Light thinks it travels faster than anything but it is wrong. No matter how fast light travels, it finds the darkness has always got there first, and is waiting for it." – Terry Pratchett`
    },
    'saurabh-kapoor': {
        name: 'Saurabh Kapoor',
        role: 'Chief Executive Officer',
        linkedin: 'https://linkedin.com/in/saurabh-kapoor',
        bio: `When Saurabh's first son was born, his perspective changed. It sparked a new way of thinking about the future of the planet. Decarbonisation was already a subject of professional interest, but now it had become a deeply personal goal. That epiphany encouraged Saurabh to explore new ways of making clean energy an affordable reality and, leaning on 20 years of commercial and project management experience in the power generation sector, he refocused his efforts on decarbonising the energy sector.

Now, his mechanical engineering expertise and knack of problem-solving help to align Syntec Fuel with its long-term commercial objectives and drive the business forwards.

"Simplicity is the ultimate sophistication" – Leonardo da Vinci`
    },
    'ulrich-koss': {
        name: 'Ulrich Koss',
        role: 'Chief Technologist',
        linkedin: 'https://linkedin.com/in/ulrich-koss',
        bio: `Ulrich (Uli) is a technological dynamo, drawing almost 30 years of experience in the energy sector to make innovative ideas a reality. He is the inventor or co-inventor of more than 40 patents in gas, petrochemical and carbon capture technology. For the last two decades, Uli has been a passionate advocate for carbon reduction and clean energy solutions and that he brings that insight, scientific experiences, and hands-on experience of the design, start-up and operation of process plants to the Syntec Fuel team.

Away from the office, Uli is equally keen to take on new challenges. He is working on mastering the guitar and continues to be active on the local tennis scene where he ranks highly in singles tournaments.

"Remember to look up at the stars and not down at your feet. Try to make sense of what you see and wonder about what makes the universe exist. Be curious. And however difficult life may seem, there is always something you can do and succeed at. It matters that you don't just give up. Unleash your imagination. Shape the future." – Stephen Hawking`
    },
    'nihad-kasraoui': {
        name: 'Nihad Kasraoui',
        role: 'Head of Process Engineering',
        linkedin: 'https://linkedin.com/in/nihad-kasraoui',
        bio: `Nihad says that her young son inspires her with his endless curiosity for the world. The apple, it seems, does not fall far from the tree. She joined the Syntec Fuel team in 2023 from a multinational oil and gas organisation in Spain precisely because of the exciting challenge found in our startup environment.

A new role and a new country can be daunting for some – but those changes only fuel her adventurous mind. She relishes the opportunity to enact positive, swift changes in an agile business and never turns down the chance for greater learning. Indeed, she's concurrently undertaking a PhD with the University of Antwerp on the emerging risks related to energy transition and changing technologies. Why? Because the industry is moving at pace – and there's so much to explore.

"Scientific work must not be considered from the point of view of the direct usefulness of it. It must be done for itself, for the beauty of science, and then there is always the chance that a scientific discovery may become like the radium a benefit for mankind." ― Marie Curie`
    },
    'nina-bukreieva': {
        name: 'Nina Bukreieva',
        role: 'Assistant and Office Manager',
        linkedin: 'https://linkedin.com/in/nina-bukreieva',
        bio: `Having graduated in Law from the Kyiv Mohyla National University in 2022, Nina intends to continue practising law while providing the Syntec Fuel team with valuable legal insight and supporting the organisation with its day-to-day operations. With a particular interest in environmental law and contract law, Nina believes she's in the best place to get hands-on experience in a growing business.

Currently, Nina also keeps the office running smoothly, assisting the team with administrative duties, implementing efficient processes and taking care of GDPR practices. She's proud to be part of a mission-led company that is committed to contributing to the hydrogen economy revolution and promoting environmental sustainability for generations to come.

"In my view, all that is necessary for faith is the belief that by doing our best, we shall succeed in our aims: the improvement of mankind." – Rosalind Franklin`
    },
    'pedro-alvarez': {
        name: 'Pedro Álvarez',
        role: 'Head of R&D',
        linkedin: 'https://linkedin.com/in/pedro-alvarez',
        bio: `When Pedro commits to something, he really does commit to it. Away from the office you might encounter that spirit on the squash court, at CrossFit, or on a run. At Syntec Fuel, he uses that relentless drive, alongside his knowledge and know-how, to help make our technology a success.

Pedro is key in enabling our scale-up from the lab to industry, gathering information from our experiments and refining our technology accordingly. He enjoys being at the cutting edge of innovation – noting how few companies in the world have a process in the same mould as our silicon-based hydrogen technology. The extraordinary potential of our technology is just one of the reasons he was so keen to join the team.

"What counts in life is not the mere fact that we have lived. It is what difference we have made to the lives of others that will determine the significance of the life we lead." – Nelson Mandela`
    },
    'matthias-schnellmann': {
        name: 'Matthias Schnellmann',
        role: 'Senior Project Development Manager',
        linkedin: 'https://linkedin.com/in/matthias-schnellmann',
        bio: `Matthias likes to be at the forefront of change. He's attracted to sizeable and complex tasks – such as helping the aviation sector to become more sustainable and to reach climate targets – precisely because they pose the greatest challenge. He also cites the opportunity to enact swift, meaningful change as a driving force behind his work.

Matthias joined the team in 2023, bringing a wealth of technical expertise and industry knowledge. His PhD studies at the University of Cambridge, that saw him develop a new approach to the holistic analysis of energy technologies (from the fundamental science underpinning them to the industrial scale), as well as his postdoctoral research, provided the launchpad for his move into industry. First, at INEOS where he oversaw a number of key decarbonisation projects, and now with Syntec Fuel where he plays a catalysing role in putting our strategic objectives into action.

Away from the office, he enjoys getting to explore with his young family and hiking, running and cycling his way around the Swiss outdoors.

"The best way to predict the future is to create it." – Alan Kay`
    },
    'staffan-joensson': {
        name: 'Staffan Joensson',
        role: 'Project Director',
        linkedin: 'https://linkedin.com/in/staffan-joensson',
        bio: `Having more than 30 years of Project Management experience, Staffan has managed everything from small pilot plants to large EPC projects. A chemical engineer by training, he has worked internationally within the fields of chemical engineering and power, both with R&D (Carbon Capture & Storage) and plant execution projects.

When growing up in Sweden, he spent his spare time outdoors and still does that, on a bike or on skis, and sometimes on the golf course. Seeing how climate change impacts nature was the trigger for him to change career and start working on CCS in 2009. Since then he has done projects in many other fields like solar panels and circular economy.

"Continuous improvement is better than delayed perfection" – Mark Twain`
    },
    'fabian-dhont': {
        name: 'Fabian Dhont',
        role: 'Plant Design Engineer',
        linkedin: 'https://linkedin.com/in/fabian-dhont',
        bio: `Fabian loves nothing more than being at the top of a mountain. He often embarks on multi-day hikes from peak to peak, escaping into nature. That desire to seek out and conquer new challenges makes him the ideal person to help Syntec Fuel meet our lofty ambitions.

A true team player (he played handball for almost 20 years with the his hometown team), Fabian brings a passion for sustainability and cites the fast-paced environment of a start-up company as precisely the sort of challenge he looks for. He brings an expertise in electromechanical and piping engineering, from his home studying at KU Leuven and working for Worley. He'll be spearheading the design of our plants and creating models for our future developments.

He and his partner moved to Switzerland from his native Belgium in early 2024, as they had always hoped to work and live abroad. As always, he's looking for new adventures. His skiing, he says, is 'improving'.

"Read the directions, even if you don't follow them." – Mary Schmich`
    },
    'jorge-gonzalez': {
        name: 'Dr. Jorge A. González',
        role: 'Senior Chemist',
        linkedin: 'https://linkedin.com/in/jorge-gonzalez',
        bio: `'I really enjoy the power of prediction', says Jorge. It's one of the reasons he says he's so passionate about chemistry, and why he looks to take on new projects at the cutting edge of science.

Having worked in academia for many years, in the UK and then at the University of Zurich, Jorge started to look elsewhere. Though he loved the research and teaching, he sought a role with a greater emphasis on application – particularly where applied chemistry could be beneficial to peoples' lives. That's where Syntec Fuel comes into the story. Jorge was drawn to the vision of clean hydrogen energy, and a chance to improve the technology and make our process more efficient and optimised for scale-up.

Jorge feels very much at home in Zurich and the Swiss terrain, having been born in the mountains of Mexico. Away from the office he enjoys getting out for a run in the forests, but you might also spot him bringing his Salsa moves to the nearest dancefloor.

"Science may set limits to knowledge, but should not set limits to imagination." – Bertrand Russell`
    },
    'victoria-genissel': {
        name: 'Victoria Genissel',
        role: 'Senior Process Engineer',
        linkedin: 'https://linkedin.com/in/victoria-genissel',
        bio: `There was a time when Victoria dreamed of being a pilot. That particular career path may not have taken off but it worked out for the best, as she brings her expertise in process engineering to Syntec Fuel to help shape the future of clean energy.

After early roles at ExxonMobil and TechnipFMC, Victoria specialised as a process engineer at Axens, managing a small team who sought to understand the different technologies available and how best to deploy them. She joined Syntec Fuel to be part of an ambitious organisation looking to make a difference through sustainable technology. She'll help us to optimise the industrialisation of our processes and increase our capacity – taking our lab-based technology to the next level.

Having always studied in international environments, she jumped at the chance to move to Zurich and take her next career step outside of France. She loves to host friends and cook – but, ever the engineer, she's always keen to find the most efficient way of creating a meal!

"Nothing is lost, nothing is created, everything is transformed" – Antoine Lavoisier`
    },
    'bettina-eberle': {
        name: 'Bettina Eberle',
        role: 'Sustainability Engineer',
        linkedin: 'https://linkedin.com/in/bettina-eberle',
        bio: `Bettina joined as an intern in 2024 following her Bachelor's Degree in Chemical Engineering at ETH Zürich. She made quite the impression, so she's staying on with the team throughout her Master's Degree.

She's drawn to projects that bring pioneering research into industry, where it can be applied to benefit the environment and prevent it from being 'stuck in the textbook' – so she sees Syntec Fuel as the perfect fit.

She's been crucial in developing a lifecycle assessment of our product (alongside the Paul Scherrer Institut), which quantifies the environmental impact of our silicon-based hydrogen technology across different supply chain models, helping us to optimise our process and benchmark against competitors.

Bettina is a true polyglot – fluent in Spanish, German, English and French (with a little Russian and Latin for good measure). When not in the office or studying, she loves a game of volleyball, is an avid reader, and connects with her maternal heritage through traditional Peruvian dancing.

"Only those who have the patience to do simple things perfectly will acquire the skill to do difficult things easily" – Friedrich Schiller.`
    },
    'olivier-van-bladel': {
        name: 'Olivier van Bladel',
        role: 'Product Manager',
        linkedin: 'https://linkedin.com/in/olivier-van-bladel',
        bio: `Olivier joined us in early 2025 and plays an essential role in our ambitious plans for scaling up operations. He's always had an interest in 'greening the energy industry' and new technologies – making Syntec Fuel the perfect fit.

As our Product Manager, he's responsible for defining and managing our products across their lifecycle and to establish supply chains necessary to meet current and future demand. Whatever direction our ongoing or future research and development takes, Olivier will be tasked with making sure our products are ready to be deployed in the field.

Olivier studied Chemical Engineering in his home city of Leuven, Belgium, before joining Mayekawa Europe where, among other things, he played a vital role in developing demonstration projects. After injuries brought his football career to an end, he embarked on a 10-month adventure around South America before setting his sights on Switzerland. Now, his spare time is filled with skiing, hiking, mountain biking and more.

"For every complex problem there is an answer that is clear, simple, and wrong." - H.L. Mencken`
    },
    'zahra-majidian': {
        name: 'Zahra Majidian',
        role: 'Project Engineer',
        linkedin: 'https://linkedin.com/in/zahra-majidian',
        bio: `From delivering oil and gas mega-projects in the Middle East (and being the first female Programme Director of an Iranian petrochemical plant) to spearheading the development of Turkey's pioneering green ammonia project, it's fair to say that Zahra brings a wealth of expertise to the Syntec Fuel team.

She joined in April 2025 as Project Engineer, tasked with managing engineering activities for projects in development and under implementation. She is responsible for ensuring alignment across project functions and continuously improving operations in close collaboration with the team.

Having a background in Chemical Engineering, Zahra has almost two decades of experience in managing projects in oil, gas, petrochemicals, and renewables sectors. She is now leveraging her extensive industrial experience to advancing the energy transition, which she is committed to.

Away from work, Zahra is an avid reader (currently interested in exploring how AI will shape the future of project management), and she enjoys taking advantage of the wonderful walking spaces around her home in Switzerland.

With science and love for the planet, Zahra strives to develop clean aviation fuel in harmony with nature. Routed in ancient culture, toward a greener future.

"He who possesses knowledge, holds true power" Ferdowsi`
    }
};

// Initialize team functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initTeamModals();
});

function initTeamModals() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const bioButton = member.querySelector('.btn-bio');
        const memberId = member.getAttribute('data-member');
        
        if (bioButton && teamData[memberId]) {
            bioButton.addEventListener('click', function() {
                openTeamModal(memberId);
            });
        }
    });
    
    // Close modal when clicking outside or pressing Escape
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('team-modal-overlay')) {
            closeTeamModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeTeamModal();
        }
    });
}

function openTeamModal(memberId) {
    const memberData = teamData[memberId];
    if (!memberData) return;
    
    // Create modal HTML
    const modalHTML = `
        <div class="team-modal-overlay">
            <div class="team-modal" role="dialog" aria-labelledby="modal-title" aria-modal="true">
                <div class="team-modal-header">
                    <h2 id="modal-title">${memberData.name}</h2>
                    <button class="team-modal-close" aria-label="Close modal">&times;</button>
                </div>
                <div class="team-modal-content">
                    <div class="team-modal-info">
                        <p class="team-modal-role">${memberData.role}</p>
                        ${memberData.linkedin ? `<a href="${memberData.linkedin}" target="_blank" rel="noopener noreferrer" class="linkedin-link">LinkedIn Profile</a>` : ''}
                    </div>
                    <div class="team-modal-bio">
                        ${memberData.bio.split('\n\n').map(paragraph => `<p>${paragraph}</p>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to DOM
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    document.body.classList.add('modal-active');
    
    // Focus management
    const modal = document.querySelector('.team-modal');
    const closeButton = modal.querySelector('.team-modal-close');
    
    // Focus the close button
    setTimeout(() => closeButton.focus(), 100);
    
    // Add close event listener
    closeButton.addEventListener('click', closeTeamModal);
    
    // Track modal open event
    if (typeof gtag !== 'undefined') {
        gtag('event', 'team_modal_open', {
            event_category: 'Team',
            event_label: memberData.name
        });
    }
}

function closeTeamModal() {
    const modal = document.querySelector('.team-modal-overlay');
    if (modal) {
        document.body.classList.remove('modal-active');
        modal.remove();
    }
}

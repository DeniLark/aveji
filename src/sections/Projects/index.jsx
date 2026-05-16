import "./styles.scss"
import project1 from "../../assets/projects/project1.jpg"
import project2 from "../../assets/projects/project2.jpg"
import project3 from "../../assets/projects/project3.jpg"
import project4 from "../../assets/projects/project4.jpg"
import project5 from "../../assets/projects/project5.jpg"
import project6 from "../../assets/projects/project6.jpg"
import { PhotoProvider, PhotoView } from "react-photo-view"

const images = [project1, project2, project3, project4, project5, project6]

const Projects = () => {
  return (
    <section className="projects">
      <h2 className="h2">Проекты</h2>
      <div className="projects__gallery">
        <PhotoProvider>
          {images.map((item, index) => {
            const altText = "Фото проекта номер " + (index + 1)
            return (
              <PhotoView key={index} src={item}>
                <img src={item} alt={altText} />
              </PhotoView>
            )
          })}
        </PhotoProvider>
      </div>
    </section>
  )
}

export default Projects
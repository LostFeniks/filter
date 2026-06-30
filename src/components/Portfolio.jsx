import React, { Component } from "react";
import Toolbar from "./Toolbar";
import ProjectList from "./ProjectList";
import projects from "../projects";

class Portfolio extends Component {
  constructor(props) {
    super(props);

    this.state = {
      selected: "All",
    };
  }

  onSelectFilter = (filter) => {
    this.setState({
      selected: filter,
    });
  };

  render() {
    const filters = [
      "All",
      ...new Set(projects.map((project) => project.category)),
    ];

    const visibleProjects =
      this.state.selected === "All"
        ? projects
        : projects.filter(
            (project) => project.category === this.state.selected
          );

    return (
      <>
        <Toolbar
          filters={filters}
          selected={this.state.selected}
          onSelectFilter={this.onSelectFilter}
        />

        <ProjectList projects={visibleProjects} />
      </>
    );
  }
}

export default Portfolio;
package com.lms.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotBlank;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CourseDTO {
    private Long id;

    @NotBlank(message = "Title cannot be blank")
    private String title;

    private String description;
    private String courseCode;
    private Long instructorId;
    private String instructorName;
    private Integer maxStudents;
    private String status;
}

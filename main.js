$(document).ready(function() {
    
    const MOCK_API_URL = 'https://6922614b09df4a4923224e7e.mockapi.io/v1/students';
    const $courseList = $('#course-list');
    const $loadingMessage = $('#loading-message');

    function fetchAndRenderCourses() {

        $loadingMessage.show();

        $.ajax({
            url: MOCK_API_URL,
            method: 'GET',
            dataType: 'json',
            success: function(data) {

                $loadingMessage.hide();

                // HIỂN THỊ NGUYÊN DỮ LIỆU TỪ API
                renderCourses(data);
            },
            error: function(jqXHR, textStatus, errorThrown) {
                $loadingMessage.text("Lỗi tải dữ liệu. Vui lòng thử lại sau.");
                console.error("AJAX Error:", textStatus, errorThrown);
            }
        });
    }

    function renderCourses(courses) {
        $courseList.empty();

        courses.forEach(item => {

            const card = `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card h-100">
                        <img src="${item.image}" class="card-img-top" alt="${item.title}">
                        
                        <div class="card-body">
                            <h5 class="card-title">${item.title}</h5>
                            <p class="card-text text-muted">GV: ${item.instructor}</p>
                            <p class="card-text">
                                <strong>Giá:</strong> ${item.price} VNĐ
                            </p>
                            <p>${item.description}</p>
                        </div>

                        <div class="card-footer d-grid">
                            <a href="#" class="btn btn-primary">Đăng ký ngay</a>
                        </div>
                        <div class="card-footer d-grid">
                            <a href="#" class="btn btn-primary">Đăng ký ngay</a>
                        </div>
                    </div>
                </div>
            `;

            $courseList.append(card);
        });
    }

    fetchAndRenderCourses();
});
////
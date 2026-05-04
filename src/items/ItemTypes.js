export const ITEM_TYPES = {
    MISSILE: 'MISSILE',
    SHIELD: 'SHIELD',
    NITRO_REFILL: 'NITRO_REFILL',
    SUPER_BOOST: 'SUPER_BOOST'
};

// Định nghĩa cơ chế xử lý khi người chơi bấm nút "Dùng Item" (Shift/Ctrl)
export const ItemProcessor = {
    useItem: (car, weaponSystem, shieldSystem) => {
        if (!car.hasItem || !car.itemType) return;

        switch (car.itemType) {
            case ITEM_TYPES.MISSILE:
                // Tìm mục tiêu gần nhất phía trước (Giả định có hàm findTarget)
                let target = weaponSystem.findTargetAhead(car);
                if (target) weaponSystem.fireMissile(car, target);
                break;
            case ITEM_TYPES.SHIELD:
                shieldSystem.activate(car);
                break;
            case ITEM_TYPES.NITRO_REFILL:
                car.nitroAmount = 100;
                break;
            case ITEM_TYPES.SUPER_BOOST:
                car.boostTimer = 2000; // Boost 2 giây liên tục
                break;
        }

        // Dùng xong thì xóa Item
        car.hasItem = false;
        car.itemType = null;
        window.EventBus.emit('ITEM_USED', { carId: car.id });
    }
};